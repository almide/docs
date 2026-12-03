---
title: Introduction
description: Almide is a statically-typed language for code that AI writes and edits. When the model is wrong, the compiler says so at author time and names the fix.
---

Almide is a statically-typed programming language for code that AI writes and edits. The claim is not that the model gets it right. It is that **when the model is wrong, the compiler says so at author time and names the fix**. One source compiles to a native binary (via Rust) and to WebAssembly, with the same stdout, stderr and exit code on both.

## An edit that survives

A model adds a case to a type and, as models do, touches nothing else:

```almide no-check
type Shape =
  | Circle(Float)
  | Square(Float)
  | Triangle(Float, Float)   // the edit

fn area(s: Shape) -> Float =
  match s {
    Circle(r) => 3.14159 * r * r
    Square(w) => w * w
  }
```

```text
error[E010]: non-exhaustive match: missing Triangle(_, _)
  --> shape.almd:7:9
  in match
  here: match s {
  hint: add arms for Triangle(_, _):
  Triangle(arg1, arg2) => _
Or use `_ => todo()` to compile incrementally.
```

The diagnostic is the fix: the model's next turn is `Triangle(b, h) => 0.5 * b * h`, and the program compiles.

## Core idea

Most programming languages optimize for human expressiveness. Almide optimizes for **predictability**. At every generation step, the set of valid next tokens is as small as possible. This means:

- **One way to write it** — no synonyms, no alternative syntax
- **Types everywhere** — every function signature is fully typed
- **Effects are visible** — `effect fn` marks side effects in the type
- **No magic** — no implicit conversions, no macros, no reflection

## Multi-target compilation

Almide compiles to two targets from the same source, and they are guaranteed to
behave identically:

| Target | Use case |
|--------|----------|
| **Native** (via Rust) | Production binaries, system programming |
| **WASM** | Browser, edge computing, sandboxed execution |

```bash
almide run app.almd                  # Compile + execute natively
almide run app.almd --target wasm    # Execute on wasmtime
almide build app.almd --target wasm  # Build a .wasm module
```

Same stdout, same stderr, same exit code on both — see
[WebAssembly](/docs/guide/wasm/).

## Design principles

| Principle | Definition |
|-----------|------------|
| **Predictable** | The next valid syntax can be narrowed tightly at each step |
| **Local** | Understanding a function requires only nearby context |
| **Repairable** | Errors return near-unique fix candidates |
| **Compact** | High semantic density with low syntactic noise |

## What Almide looks like

```almide
import fs

// Pure function — no side effects
fn fibonacci(n: Int) -> Int =
  if n <= 1 then n
  else fibonacci(n - 1) + fibonacci(n - 2)

// Type with variants (algebraic data type)
type Shape =
  | Circle(Float)
  | Rectangle(Float, Float)

fn area(s: Shape) -> Float =
  match s {
    Circle(r) => 3.14159 * r ^ 2,
    Rectangle(w, h) => w * h,
  }

// Effect function — can fail, can do I/O
effect fn read_config(path: String) -> Result[String, String] = {
  let content = fs.read_text(path)!
  ok(content)
}
```

## Next steps

- [Install Almide](/docs/getting-started/installation/) to start writing code
- [Hello World](/docs/getting-started/hello-world/) for your first program
- [Language Guide](/docs/guide/types/) for a comprehensive tour
