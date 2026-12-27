"""Package a pinned, offline CPython WASI lab for the static book."""
import ast
import base64
import builtins
import gzip
from hashlib import sha512
from html import unescape
from io import BytesIO
import os
from pathlib import Path
import re
import shutil
import symtable
import tarfile
import tempfile
from urllib.request import urlopen
import warnings

# The runtime is fetched at build time only. Each archive is verified before
# reading its allow-listed files, including when reusing the local cache.
PYTHON = (
    "https://registry.npmjs.org/@antonz/python-wasi/-/python-wasi-3.12.0.tgz",
    "HPAJPGMGRU2eBcXbOfyCnqiTUBrXNGJv0hkXaFXk6TQSRYEP2OVrdHE/JKbR2aTXe+A7uI1n42gVFOVHLGJolw==",
)
SHIM = (
    "https://registry.npmjs.org/@bjorn3/browser_wasi_shim/-/browser_wasi_shim-0.4.2.tgz",
    "/iHkCVUG3VbcbmEHn5iIUpIrh7a7WPiwZ3sHy4HZKZzBdSadwdddYDZAII2zBvQYV0Lfi8naZngPCN7WPHI/hA==",
)
PSF = (
    "https://raw.githubusercontent.com/python/cpython/v3.12.0/LICENSE",
    "cDZ7kIIEtZIuXZ0qzjlDfbqh7v2tF5e1DMbn3KFo2bWRmTU7rd3K7uErSdMo/IEy9iiVI4PP5oA8tPS/m51thg==",
)


def download(package, cache):
    url, digest = package
    path = cache / ("cpython-3.12.0-LICENSE" if package == PSF else url.rsplit("/", 1)[1])
    if path.exists():
        data = path.read_bytes()
    else:
        with urlopen(url, timeout=30) as response:
            data = response.read(15 * 1024 * 1024)
    if sha512(data).digest() != base64.b64decode(digest):
        raise ValueError(f"Runtime integrity check failed for {path.name}")
    if not path.exists():
        with tempfile.NamedTemporaryFile(dir=cache, delete=False) as temp:
            temp.write(data)
        Path(temp.name).replace(path)
    return data


def limit_memory(binary):
    # This exact pinned module declares one 160-page memory with no maximum.
    # Give it an explicit 2048-page (128 MiB) upper bound; preserve the rest.
    original = bytes.fromhex("05 04 01 00 a0 01")
    limited = bytes.fromhex("05 06 01 01 a0 01 80 10")
    if binary.count(original) != 1 or binary.index(original) != 14123:
        raise ValueError("Unexpected CPython WASM memory section")
    return binary.replace(original, limited)


def prepare_runtime(output):
    mode = os.environ.get("PYTHON_BOOK_RUNTIME", "auto")
    if mode not in {"off", "auto", "required"}:
        raise ValueError("PYTHON_BOOK_RUNTIME must be auto, required or off")
    if mode == "off":
        return False
    cache = Path(os.environ.get("PYTHON_BOOK_CACHE", Path.home() / ".cache" / "python-basic-book"))
    try:
        cache.mkdir(parents=True, exist_ok=True)
        python, shim, license_text = (download(item, cache) for item in (PYTHON, SHIM, PSF))
    except OSError as error:
        if mode == "required":
            raise
        warnings.warn(f"Building the static edition without the Python lab: {error}")
        return False

    output.mkdir()
    with tarfile.open(fileobj=BytesIO(python), mode="r:gz") as archive:
        wasm = archive.extractfile("package/dist/python.wasm").read()
        (output / "python.wasm.gz").write_bytes(gzip.compress(limit_memory(wasm), 6, mtime=0))
        (output / "LICENSE-APACHE").write_bytes(archive.extractfile("package/LICENSE").read())
    with tarfile.open(fileobj=BytesIO(shim), mode="r:gz") as archive:
        for name in ["wasi", "wasi_defs", "fd", "fs_mem", "debug"]:
            (output / f"{name}.js").write_bytes(archive.extractfile(f"package/dist/{name}.js").read())
        (output / "LICENSE-MIT").write_bytes(archive.extractfile("package/LICENSE-MIT").read())
    (output / "LICENSE-PSF").write_bytes(license_text)
    (output / "NOTICE.txt").write_text(
        "CPython 3.12.0 by the Python Software Foundation (LICENSE-PSF).\n"
        "VMware Labs / @antonz/python-wasi 3.12.0 (LICENSE-APACHE).\n"
        "Modification by Python Basic Book: maximum linear memory set to 128 MiB.\n"
        "@bjorn3/browser_wasi_shim 0.4.2 (LICENSE-MIT).\n", encoding="utf-8")
    shutil.copyfile(Path(__file__).with_name("python-worker.js"), output / "worker.js")
    return True


# Eligibility is a teaching aid. Isolation is provided by the WebAssembly
# instance and its three memory-only file descriptors, even after edits.
_MODULES = set("math random statistics collections itertools functools operator string "
               "re json csv datetime bisect heapq array decimal fractions typing sys".split())
_BLOCK = re.compile(r'(<pre><code class="language-py(?:thon)?">)(.*?)(</code></pre>)', re.S)


def standalone(source):
    if "❌" in source:
        return False
    try:
        tree = ast.parse(source)
        symbols = symtable.symtable(source, "<lesson>", "exec")
    except (SyntaxError, ValueError):
        return False
    if not any(isinstance(x, ast.Call) and isinstance(x.func, ast.Name)
               and x.func.id == "print" for x in ast.walk(tree)):
        return False
    for node in ast.walk(tree):
        if isinstance(node, ast.Import) and any(n.name not in _MODULES for n in node.names):
            return False
        if isinstance(node, ast.ImportFrom) and (node.level or node.module not in _MODULES):
            return False
        if isinstance(node, ast.Name) and node.id in {"open", "exec", "eval", "breakpoint", "help"}:
            return False
        if isinstance(node, ast.Constant) and node.value is Ellipsis:
            return False
    defined = set(dir(builtins)) | {s.get_name() for s in symbols.get_symbols()
                                    if s.is_assigned() or s.is_imported()}

    def complete(scope):
        return (all(s.get_name() in defined for s in scope.get_symbols()
                    if s.is_referenced() and s.is_global())
                and all(complete(child) for child in scope.get_children()))

    return complete(symbols)


def install_runtime(runtime, book, pages):
    shutil.copytree(runtime, book / "python-runtime", dirs_exist_ok=True)

    def mark(match):
        if standalone(unescape(match[2])):
            return match[1].replace("<pre>", '<pre data-python-lab>') + match[2] + match[3]
        return match[0]

    count = 0
    for page in pages:
        path = book / page
        text = path.read_text(encoding="utf-8")
        updated = _BLOCK.sub(mark, text)
        if updated != text:
            path.write_text(updated, encoding="utf-8")
        count += updated.count("<pre data-python-lab>")
    print(f"{count} runnable Python examples in {book.name}")
