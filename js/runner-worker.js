// Runs examples with Pyodide: real CPython compiled to WebAssembly, so the browser can run Python.
// It lives in a Web Worker (a background thread), so an endless loop can't freeze the page:
// the page just stops this worker and starts a new one.
//
// Pyodide 0.29.5 ships Python 3.13, the same version the example checker runs.
importScripts("https://cdn.jsdelivr.net/pyodide/v0.29.5/full/pyodide.js");

const ready = loadPyodide().then((py) => {
  self.postMessage({ type: "ready" });
  return py;
});
ready.catch((err) => self.postMessage({ type: "failed", message: String(err) }));

// Set up each run: a brand-new __main__ module and its own empty folder, like the checker's fresh
// `python` per example. So __name__ is "__main__", classes print as <class '__main__.Dog'>,
// unittest finds the tests, and files one example writes can't trip up the next.
//
// run() runs the code as a plain script, so a stray top-level `await` is a SyntaxError and an
// uncaught StopIteration stays a StopIteration, as in normal Python.
//
// asyncio.run() is the exception. It has to wait for the browser (for asyncio.sleep, say), and a
// plain script can only do that in browsers with a feature called JSPI, which Safari lacks. So
// run_async() rewrites each top-level `asyncio.run(x)` into `await x` and lets Pyodide await it:
// the same result, on any browser.
const SETUP = `
import ast, os, sys, tempfile, types
os.chdir(tempfile.mkdtemp())
main = types.ModuleType("__main__")
sys.modules["__main__"] = main

def run(code, scope):
    exec(compile(code, "<exec>", "exec"), scope)

class AwaitInstead(ast.NodeTransformer):
    def visit_Call(self, node):
        self.generic_visit(node)
        f = node.func
        if (isinstance(f, ast.Attribute) and f.attr == "run" and isinstance(f.value, ast.Name)
                and f.value.id == "asyncio" and len(node.args) == 1 and not node.keywords):
            return ast.Await(node.args[0])
        return node
    # await is only allowed at the top level here, so leave function and class bodies alone
    def visit_FunctionDef(self, node): return node
    visit_AsyncFunctionDef = visit_Lambda = visit_ClassDef = visit_FunctionDef

async def run_async(code, scope):
    tree = ast.fix_missing_locations(AwaitInstead().visit(ast.parse(code, "<exec>")))
    result = eval(compile(tree, "<exec>", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT), scope)
    if result is not None:
        await result
`;

self.onmessage = async ({ data: { id, code } }) => {
  const py = await ready;
  const chunks = [];   // [text, isError] in the order they were printed
  py.setStdout({ batched: (s) => chunks.push([s + "\n", false]) });
  py.setStderr({ batched: (s) => chunks.push([s + "\n", true]) });
  py.setStdin({ stdin: () => undefined });   // input() has nobody to ask: it raises EOFError

  const setup = py.globals.get("dict")();
  let error = null;
  try {
    py.runPython(SETUP, { globals: setup, filename: "<runner>" });
    setup.set("code", code);
    if (/\basyncio\.run\(/.test(code)) {
      await py.runPythonAsync("await run_async(code, main.__dict__)", { globals: setup, filename: "<runner>" });
    } else {
      py.runPython("run(code, main.__dict__)", { globals: setup, filename: "<runner>" });
    }
  } catch (err) {
    error = { type: err.type || "Error", message: String(err.message || err) };
  } finally {
    try { py.runPython("import sys\nsys.stdout.flush()\nsys.stderr.flush()"); } catch { /* nothing to flush */ }
    setup.destroy();
  }
  self.postMessage({ type: "result", id, chunks, error });
};
