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

self.onmessage = async ({ data: { id, code } }) => {
  const py = await ready;
  const chunks = [];   // [text, isError] in the order they were printed
  py.setStdout({ batched: (s) => chunks.push([s + "\n", false]) });
  py.setStderr({ batched: (s) => chunks.push([s + "\n", true]) });
  py.setStdin({ stdin: () => undefined });   // input() has nobody to ask: it raises EOFError

  // Each run gets a brand-new __main__ module and its own empty folder, like the checker's fresh
  // `python` per example: __name__ is "__main__", classes print as <class '__main__.Dog'>,
  // unittest finds the tests, and files one example writes can't trip up the next.
  const setup = py.globals.get("dict")();
  let scope = null, run = null;
  let error = null;
  try {
    scope = py.runPython(`
import os, sys, tempfile, types
os.chdir(tempfile.mkdtemp())
main = types.ModuleType("__main__")
sys.modules["__main__"] = main
def run(code, scope):
    exec(compile(code, "<exec>", "exec"), scope)
main.__dict__`, { globals: setup, filename: "<runner>" });
    // Run it as a plain script, so a stray top-level `await` is a SyntaxError and an uncaught
    // StopIteration stays a StopIteration, as in normal Python. callPromising lets asyncio.run()
    // wait for the browser inside that plain script.
    run = setup.get("run");
    await run.callPromising(code, scope);
  } catch (err) {
    error = { type: err.type || "Error", message: String(err.message || err) };
  } finally {
    try { py.runPython("import sys\nsys.stdout.flush()\nsys.stderr.flush()"); } catch { /* nothing to flush */ }
    setup.destroy();
    scope?.destroy();
    run?.destroy();
  }
  self.postMessage({ type: "result", id, chunks, error });
};
