// The host supplies only in-memory stdin/stdout/stderr. Each run instantiates
// fresh WASM memory. No directory, JS bridge or network adapter is exposed.
import WASI from './wasi.js'
import {File, OpenFile, ConsoleStdout} from './fs_mem.js'

let compiled
async function loadPython() {
  const result = await fetch(new URL('python.wasm.gz', import.meta.url), {
    credentials: 'omit', mode: 'same-origin', redirect: 'error'
  })
  if (!result.ok) throw new Error('Runtime unavailable')
  const bytes = new Uint8Array(await result.arrayBuffer())
  // Some static servers transparently decompress .gz responses.
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
    return WebAssembly.compile(await new Response(stream).arrayBuffer())
  }
  return WebAssembly.compile(bytes)
}

// Echo input like a terminal. Give tracebacks the same numbered lines as the
// editor without interpolating reader text into this bootstrap program.
const bootstrap = `import builtins, linecache, sys, traceback
source = bytes.fromhex(sys.argv.pop()).decode("utf-8")
linecache.cache["main.py"] = (len(source), None, source.splitlines(True), "main.py")
read = builtins.input
def read_line(prompt=""):
    value = read(prompt)
    print(value)
    return value
builtins.input = read_line
try:
    exec(compile(source, "main.py", "exec"), {"__name__": "__main__"})
except Exception as error:
    traceback.print_exception(type(error), error, error.__traceback__.tb_next)
    sys.exit(1)
`

self.onmessage = async ({data: {source, stdin}}) => {
  try {
    compiled ??= await loadPython()
  } catch {
    postMessage({status: 'unavailable'})
    return
  }
  postMessage({status: 'running'})
  const bytes = new Uint8Array(32 * 1024)
  let size = 0
  function collect(chunk) {
    if (chunk.length + size > bytes.length) throw new RangeError('Output limit')
    bytes.set(chunk, size)
    size += chunk.length
  }
  const input = new TextEncoder().encode(stdin + (stdin && !stdin.endsWith('\n') ? '\n' : ''))
  const descriptors = [
    new OpenFile(new File(input, {readonly: true})),
    new ConsoleStdout(collect),
    new ConsoleStdout(collect)
  ]
  // Pass ASCII argv to the WASI shim. Its argument lengths are UTF-16 counts
  // while CPython reads UTF-8 byte lengths (especially different for Chinese).
  const code = Array.from(new TextEncoder().encode(source), n => n.toString(16).padStart(2, '0')).join('')
  const wasi = new WASI(['python', '-I', '-B', '-u', '-c', bootstrap, code], [], descriptors, {debug: false})
  try {
    const python = await WebAssembly.instantiate(compiled, {wasi_snapshot_preview1: wasi.wasiImport})
    const status = wasi.start(python) === 0 ? 'done' : 'error'
    const text = new TextDecoder().decode(bytes.subarray(0, size))
    postMessage({status, text})
  } catch (error) {
    postMessage({status: error.message === 'Output limit' ? 'limit' : 'failed'})
  }
}
