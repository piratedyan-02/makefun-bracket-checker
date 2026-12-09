import subprocess, random, sys

def ref(data: bytes) -> bytes:
    pairs = {41: 40, 93: 91, 125: 123}
    stack = []  # (opener byte, 1-based pos)
    for i, c in enumerate(data):
        if c in (40, 91, 123):
            stack.append((c, i + 1))
        elif c in pairs:
            if not stack or stack[-1][0] != pairs[c]:
                return f"{i + 1}\n".encode()
            stack.pop()
    if stack:
        return f"{stack[0][1]}\n".encode()
    return b"ok\n"

def run(data: bytes) -> bytes:
    p = subprocess.run(["node", "main.ts"], input=data, capture_output=True)
    assert p.returncode == 0, f"exit {p.returncode}: {p.stderr!r}"
    return p.stdout

cases = [
    b"", b"()", b"[]", b"{}", b"([{}])", b"hello (world) [foo] {bar}",
    b"(", b")", b"[", b"]", b"{", b"}", b"(()", b"())", b"([)]", b"[(])",
    b"{[()]}", b"a(b[c{d}e]f)g", b"((((", b"))))", b")()(", b"([)", b"(]",
    b"no brackets at all", b"\x00\xff\x80()",
    b"(" * 100000, b"(" * 70000 + b")" * 70000,
    b"()" * 500000, b"a" * 1000000 + b"(",
    b"x" * 999999 + b")",
]
random.seed(42)
alphabet = b"()[]{}abc \n\x00\xff"
for _ in range(300):
    n = random.randint(0, 60)
    cases.append(bytes(random.choice(alphabet) for _ in range(n)))
# deep nesting past the initial 64K stack capacity
cases.append(b"(" * 200000 + b")" * 199999)  # one unclosed opener at 1
cases.append(b"(" * 200000 + b")" * 200000)  # ok

fails = 0
for idx, c in enumerate(cases):
    got, want = run(c), ref(c)
    if got != want:
        fails += 1
        print(f"FAIL case {idx}: len={len(c)} input={c[:80]!r} got={got!r} want={want!r}")
print(f"{len(cases)} cases, {fails} failures")
sys.exit(1 if fails else 0)
