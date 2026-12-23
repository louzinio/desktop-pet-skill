#!/usr/bin/env python3
"""Writes assets/js/amir/*.js from assets/python/desktop_pet/amir/*.py.

    python scripts/rig_to_js.py            # rewrite the JavaScript
    python scripts/rig_to_js.py --check    # exit 1 if it is out of date

The puppet is drawn and animated in one place, the Python; this keeps the browser's copy exactly
the same, so a new act, prop or costume is only ever written once. It understands the plain
Python those files are written in - no libraries but `math` - and stops with the line number at
anything else."""

from __future__ import annotations

import argparse
import ast
import re
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"
SOURCE, TARGET = ASSETS / "python" / "desktop_pet" / "amir", ASSETS / "js" / "amir"
MODULES = ("props", "costumes", "stage", "acts", "stunts", "rig")
HELPERS = """\
// The few things Python does that JavaScript does not, for the generated files beside this one.

export const mod = (a, b) => ((a % b) + b) % b;
export const flipped = (x) => (typeof x === "string" ? [...x].reverse().join("") : [...x].reverse());
export const repeated = (items, n) => Array.from({ length: n }, () => items).flat();
export const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i);
export const zipped = (a, b) => Array.from({ length: Math.min(a.length, b.length) }, (_, i) => [a[i], b[i]]);
export const same = (a, b) => a === b
  || (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i])));
export const radians = (degrees) => degrees * (Math.PI / 180);
export const capital = (word) => word[0].toUpperCase() + word.slice(1);
"""
HELPER_NAMES = re.findall(r"export const (\w+)", HELPERS)
PRECEDENCE = {ast.Or: 1, ast.And: 2, ast.Add: 6, ast.Sub: 6, ast.Mult: 7, ast.Div: 7, ast.Pow: 9}
OPERATORS = {ast.Add: "+", ast.Sub: "-", ast.Mult: "*", ast.Div: "/", ast.Pow: "**"}
COMPARE = {ast.Lt: "<", ast.LtE: "<=", ast.Gt: ">", ast.GtE: ">=", ast.Eq: "===", ast.NotEq: "!=="}


RESERVED = {"case", "catch", "const", "default", "delete", "do", "export", "extends", "function", "let", "new", "switch",
            "this", "throw", "typeof", "var", "void", "super", "static", "package", "interface", "private", "public"}


def camel(name: str) -> str:
    if name in RESERVED:
        return name + "_"
    if name.isupper() or name[:1].isupper():
        return name
    lead = "_" if name.startswith("_") else ""
    first, *rest = name.strip("_").split("_")
    return lead + first + "".join(part[:1].upper() + part[1:] for part in rest)


class Port(ast.NodeVisitor):
    def __init__(self, signatures: dict[str, list[str]]) -> None:
        self.signatures = signatures
        self.used: set[str] = set()
        self.out: list[str] = []
        self.depth = 0
        self.constant: set[str] = set()

    def fail(self, node: ast.AST, why: str = ""):
        raise SystemExit(f"line {getattr(node, 'lineno', '?')}: cannot port {why or ast.unparse(node)!r}")

    def helper(self, name: str) -> str:
        self.used.add(name)
        return name

    def line(self, text: str) -> None:
        self.out.append("  " * self.depth + text if text else "")

    def comment(self, text: str) -> None:
        for row in ast.literal_eval(repr(text)).strip().splitlines():
            self.line(f"// {row.strip()}".rstrip())

    # -- expressions ---------------------------------------------------------------------------

    def ex(self, node: ast.AST, inside: int = 0) -> str:
        text, precedence = self.expression(node)
        return f"({text})" if precedence < inside else text

    def expression(self, node: ast.AST) -> tuple[str, int]:
        ex, top = self.ex, 20
        if isinstance(node, ast.Constant):
            if node.value is None or isinstance(node.value, bool):
                return {None: "null", True: "true", False: "false"}[node.value], top
            if isinstance(node.value, str):
                return '"' + node.value.replace("\\", "\\\\").replace('"', '\\"') + '"', top
            return repr(node.value), top
        if isinstance(node, ast.Name):
            return "this" if node.id == "self" else camel(node.id), top
        if isinstance(node, ast.Attribute):
            if isinstance(node.value, ast.Name) and node.value.id == "math":
                return {"pi": "Math.PI"}[node.attr], top
            name = camel(node.attr)
            if isinstance(node.value, ast.Name) and node.value.id == "pet":
                name = name.lstrip("_")
            return f"{ex(node.value, top)}.{'value' and name}" if name != "value" else ex(node.value, top), top
        if isinstance(node, (ast.Tuple, ast.List)):
            return "[" + ", ".join(ex(item) for item in node.elts) + "]", top
        if isinstance(node, ast.Starred):
            return "..." + ex(node.value, top), 0
        if isinstance(node, ast.Dict):
            parts = []
            for key, value in zip(node.keys, node.values):
                if key is None:
                    parts.append("..." + ex(value, top))
                else:
                    if not isinstance(key, ast.Constant):
                        self.fail(node)
                    name = key.value if re.fullmatch(r"[A-Za-z_]\w*", str(key.value)) else repr(key.value)
                    parts.append(f"{name}: {ex(value)}")
            return "{ " + ", ".join(parts) + " }" if parts else "{}", top
        if isinstance(node, ast.UnaryOp):
            if isinstance(node.op, ast.Not):
                return "!" + ex(node.operand, 15), 15
            return "-" + ex(node.operand, 15), 8
        if isinstance(node, ast.BoolOp):
            level = PRECEDENCE[type(node.op)]
            sign = " || " if level == 1 else " && "
            return sign.join(ex(value, level + 1) for value in node.values), level
        if isinstance(node, ast.BinOp):
            return self.operation(node)
        if isinstance(node, ast.IfExp):
            return f"{ex(node.test, 1)} ? {ex(node.body)} : {ex(node.orelse)}", 0
        if isinstance(node, ast.Compare):
            return self.comparison(node)
        if isinstance(node, ast.Subscript):
            return self.subscript(node), top
        if isinstance(node, (ast.ListComp, ast.GeneratorExp)):
            return self.comprehension(node), top
        if isinstance(node, ast.Call):
            return self.call(node), top
        self.fail(node)

    def operation(self, node: ast.BinOp) -> tuple[str, int]:
        left, right, op = node.left, node.right, type(node.op)
        if op is ast.Mod:
            return f"{self.helper('mod')}({self.ex(left)}, {self.ex(right)})", 20
        if op is ast.FloorDiv:
            return f"Math.floor({self.ex(left, 7)} / {self.ex(right, 8)})", 20
        if op is ast.Mult and isinstance(left, ast.Constant) and isinstance(left.value, str):
            return f"{self.ex(left)}.repeat({self.ex(right)})", 20
        if op is ast.Mult and isinstance(left, (ast.Tuple, ast.List)):
            return f"{self.helper('repeated')}({self.ex(left)}, {self.ex(right)})", 20
        if op not in OPERATORS or isinstance(left, ast.Tuple):
            self.fail(node)
        level = PRECEDENCE[op]
        if op is ast.Pow:
            return f"{self.ex(left, 20)} ** {self.ex(right, 20)}", level
        return f"{self.ex(left, level)} {OPERATORS[op]} {self.ex(right, level + 1)}", level

    def comparison(self, node: ast.Compare) -> tuple[str, int]:
        parts, left = [], node.left
        for op, right in zip(node.ops, node.comparators):
            a, b = self.ex(left, 6), self.ex(right, 6)
            if isinstance(op, (ast.Is, ast.IsNot)):
                parts.append(f"{a} {'===' if isinstance(op, ast.Is) else '!=='} {b}")
            elif isinstance(op, (ast.In, ast.NotIn)):
                parts.append(f"{'!' if isinstance(op, ast.NotIn) else ''}{b}.includes({self.ex(left)})")
            elif isinstance(op, (ast.Eq, ast.NotEq)) and not any(isinstance(x, ast.Constant) for x in (left, right)):
                parts.append(f"{'!' if isinstance(op, ast.NotEq) else ''}{self.helper('same')}({a}, {b})")
            else:
                parts.append(f"{a} {COMPARE[type(op)]} {b}")
            left = right
        return " && ".join(parts), 2 if len(parts) > 1 else 4

    def subscript(self, node: ast.Subscript) -> str:
        value, index = self.ex(node.value, 20), node.slice
        if isinstance(index, ast.Slice):
            if index.step is not None:
                return f"{self.helper('flipped')}({value})"
            ends = [self.ex(index.lower) if index.lower else "0"] + ([self.ex(index.upper)] if index.upper else [])
            return f"{value}.slice({', '.join(ends)})"
        if isinstance(index, ast.UnaryOp):
            return f"{value}.at({self.ex(index)})"
        if isinstance(index, ast.Constant) and isinstance(index.value, str) and index.value.isidentifier():
            return f"{value}.{index.value}"
        return f"{value}[{self.ex(index)}]"

    def iterable(self, node: ast.AST) -> str:
        if isinstance(node, ast.Call):
            name = node.func.id if isinstance(node.func, ast.Name) else node.func.attr
            if name == "range":
                ends = [self.ex(arg) for arg in node.args]
                return f"{self.helper('range')}({', '.join(ends if len(ends) == 2 else ['0', *ends])})"
            if name == "enumerate":
                return f"[...{self.iterable(node.args[0])}].entries()"
            if name == "zip":
                return f"{self.helper('zipped')}({', '.join(self.ex(arg) for arg in node.args)})"
            if name == "items":
                return f"Object.entries({self.ex(node.func.value)})"
        return self.ex(node, 1)

    def comprehension(self, node) -> str:
        if len(node.generators) != 1:
            self.fail(node)
        loop = node.generators[0]
        source = self.iterable(loop.iter)
        source = f"[...{source}]" if source.endswith(".entries()") or isinstance(loop.iter, ast.Name) else source
        target = self.ex(loop.target)
        kept = "".join(f".filter(({target}) => {self.ex(test)})" for test in loop.ifs)
        body = self.ex(node.elt)
        return source + kept + (f".map(({target}) => {body})" if body != target else "")

    def call(self, node: ast.Call) -> str:
        func, args = node.func, node.args
        if isinstance(func, ast.Attribute) and isinstance(func.value, ast.Name) and func.value.id == "math":
            if func.attr == "radians":
                return f"{self.helper('radians')}({self.ex(args[0])})"
            return f"Math.{func.attr}({', '.join(self.ex(arg) for arg in args)})"
        if isinstance(func, ast.Name):
            name = func.id
            if name == "getattr":  # self's act of that name
                return f"this[\"_act\" + {self.helper('capital')}({self.ex(args[1].right)})]?.bind(this) ?? null"
            if name in ("abs", "min", "max"):
                if len(args) == 1 and name == "max":
                    default = next(self.ex(word.value) for word in node.keywords if word.arg == "default")
                    return f"Math.max({default}, ...{self.ex(args[0], 20)})"
                return f"Math.{name}({', '.join(self.ex(arg) for arg in args)})"
            if name == "float":
                return self.ex(args[0])
            if name == "int":
                return f"Math.trunc({self.ex(args[0])})"
            if name == "len":
                return f"{self.ex(args[0], 20)}.length"
            if name in ("tuple", "list"):
                inner = self.ex(args[0], 20)
                return inner if isinstance(args[0], ast.GeneratorExp) else f"[...{inner}]"
            if name == "dict":
                return "{ ..." + self.ex(args[0], 20) + " }"
            if name == "any":
                loop = args[0].generators[0]
                return f"{self.iterable(loop.iter)}.some(({self.ex(loop.target)}) => {self.ex(args[0].elt)})"
        if not isinstance(func, (ast.Name, ast.Attribute)):
            self.fail(node)
        if isinstance(func, ast.Attribute):
            method, owner = func.attr, self.ex(func.value, 20)
            if method == "append":
                return f"{owner}.push({self.ex(args[0])})"
            if method == "get" and owner.isupper():  # a table, with what to use when it is not there
                return f"({owner}[{self.ex(args[0])}] ?? {self.ex(args[1])})"
            if method == "join":
                return f"{self.ex(args[0], 20)}.join({owner})"
            if method == "replace":
                return f"{owner}.replaceAll({', '.join(self.ex(arg) for arg in args)})"
            if method == "update":
                return f"Object.assign({owner}, {self.keywords(node.keywords)})"
        name = func.id if isinstance(func, ast.Name) else func.attr
        out = [self.ex(arg) for arg in args]
        if node.keywords:
            wanted = self.signatures.get(name)
            if wanted is None:
                self.fail(node, f"keywords of {name}")
            if wanted == ["**"]:
                out.append(self.keywords(node.keywords))
            else:
                given = {word.arg: self.ex(word.value) for word in node.keywords}
                rest = wanted[len(out):]
                while rest and rest[-1] not in given:
                    rest.pop()
                out += [given.get(item, "undefined") for item in rest]
        new = "new " if name[:1].isupper() else ""
        return f"{new}{self.ex(func, 20)}({', '.join(out)})"

    def keywords(self, words: list[ast.keyword]) -> str:
        if len(words) == 1 and words[0].arg is None:
            return self.ex(words[0].value)
        return "{ " + ", ".join(f"...{self.ex(w.value, 20)}" if w.arg is None else f"{w.arg}: {self.ex(w.value)}" for w in words) + " }"

    # -- statements ------------------------------------------------------------------------------

    def block(self, body: list[ast.stmt]) -> None:
        self.depth += 1
        for node in body:
            self.statement(node)
        self.depth -= 1

    def statement(self, node: ast.stmt) -> None:
        ex = self.ex
        if isinstance(node, ast.Expr):
            if isinstance(node.value, ast.Constant):
                return self.comment(node.value.value)
            return self.line(ex(node.value) + ";")
        if isinstance(node, ast.Assign):
            target = node.targets[0]
            if len(node.targets) != 1:
                self.fail(node)
            names = [item.id for item in ast.walk(target) if isinstance(item, ast.Name) and isinstance(item.ctx, ast.Store)]
            text = ex(target)
            if names and all(name in self.constant for name in names):
                return self.line(f"const {text} = {ex(node.value)};")
            if isinstance(target, ast.Tuple):
                return self.line(f"[{text[1:-1]}] = {ex(node.value)};")
            return self.line(f"{text} = {ex(node.value)};")
        if isinstance(node, ast.AnnAssign):
            if node.value is None:
                return None
            lead = "const " if isinstance(node.target, ast.Name) and node.target.id in self.constant else ""
            return self.line(f"{lead}{ex(node.target)} = {ex(node.value)};")
        if isinstance(node, ast.AugAssign):
            return self.line(f"{ex(node.target)} {OPERATORS[type(node.op)]}= {ex(node.value)};")
        if isinstance(node, ast.Return):
            return self.line(f"return {ex(node.value)};" if node.value else "return;")
        if isinstance(node, ast.Continue):
            return self.line("continue;")
        if isinstance(node, ast.If):
            self.line(f"if ({ex(node.test)}) {{")
            self.block(node.body)
            rest = node.orelse
            while len(rest) == 1 and isinstance(rest[0], ast.If):
                self.line(f"}} else if ({ex(rest[0].test)}) {{")
                self.block(rest[0].body)
                rest = rest[0].orelse
            if rest:
                self.line("} else {")
                self.block(rest)
            return self.line("}")
        if isinstance(node, ast.For):
            source = node.iter
            if isinstance(source, ast.Call) and isinstance(source.func, ast.Name) and source.func.id == "range" and len(source.args) < 3:
                ends = [ex(arg, 5) for arg in source.args]
                start, stop = ends if len(ends) == 2 else ("0", ends[0])
                i = ex(node.target)
                self.line(f"for (let {i} = {start}; {i} < {stop}; {i} += 1) {{")
            else:
                self.line(f"for (const {ex(node.target)} of {self.iterable(source)}) {{")
            self.block(node.body)
            return self.line("}")
        self.fail(node)

    def function(self, node: ast.FunctionDef, method: bool = False) -> None:
        arguments = [arg.arg for arg in node.args.args if arg.arg != "self"]
        defaults = [None] * (len(arguments) - len(node.args.defaults)) + list(node.args.defaults)
        words = [camel(name) + (f" = {self.ex(value)}" if value is not None else "") for name, value in zip(arguments, defaults)]
        if node.args.kwarg:
            words.append(f"{node.args.kwarg.arg} = {{}}")
        body = node.body
        if isinstance(body[0], ast.Expr) and isinstance(body[0].value, ast.Constant):
            self.comment(body[0].value.value)
            body = body[1:]
        name = "constructor" if node.name == "__init__" else camel(node.name)
        lead = "get " if any(isinstance(item, ast.Name) and item.id == "property" for item in node.decorator_list) else ""
        hoisted = self.scope(node, arguments)
        self.line(f"{lead if method else 'export function '}{name}({', '.join(words)}) {{")
        self.depth += 1
        if name == "constructor" and self.derived:
            self.line("super();")
        if hoisted:
            self.line(f"let {', '.join(camel(item) for item in hoisted)};")
        self.depth -= 1
        self.block(body)
        self.line("}")

    def scope(self, function: ast.FunctionDef, arguments: list[str]) -> list[str]:
        """Which names are assigned once, in the block that uses them (const), and which are not."""
        stored: dict[str, list[tuple[ast.stmt, list[ast.stmt]]]] = {}
        order: list[str] = []

        def walk(body: list[ast.stmt]) -> None:
            for item in body:
                targets = item.targets if isinstance(item, ast.Assign) else (
                    [item.target] if isinstance(item, (ast.AugAssign, ast.AnnAssign)) else [])
                for target in targets:
                    for leaf in ast.walk(target):
                        if isinstance(leaf, ast.Name) and isinstance(leaf.ctx, ast.Store):
                            stored.setdefault(leaf.id, []).append((item, body))
                            if leaf.id not in order:
                                order.append(leaf.id)
                for part in ("body", "orelse"):
                    walk(getattr(item, part, []) if not isinstance(item, ast.Expr) else [])

        walk(function.body)
        total: dict[str, int] = {}
        for leaf in ast.walk(function):
            if isinstance(leaf, ast.Name):
                total[leaf.id] = total.get(leaf.id, 0) + 1
        single = set()
        for name, places in stored.items():
            body = places[0][1]
            here = sum(isinstance(leaf, ast.Name) and leaf.id == name for item in body for leaf in ast.walk(item))
            if len(places) == 1 and here == total[name] and name not in arguments:
                single.add(name)
        for places in stored.values():  # a, b = ... is const only if both can be
            for item, _body in places:
                names = {leaf.id for target in getattr(item, "targets", []) for leaf in ast.walk(target)
                         if isinstance(leaf, ast.Name) and isinstance(leaf.ctx, ast.Store)}
                if not names <= single:
                    single -= names
        self.constant = single
        return [name for name in order if name not in single and name not in arguments]

    def klass(self, node: ast.ClassDef) -> None:
        self.derived = node.bases[0].id if node.bases else ""
        fields = [item for item in node.body if isinstance(item, ast.AnnAssign)]
        data = any("dataclass" in ast.unparse(item) for item in node.decorator_list)
        self.line("")
        if ast.get_docstring(node):
            self.comment(ast.get_docstring(node))
        self.line(f"export class {node.name}{f' extends {self.derived}' if self.derived else ''} {{")
        self.depth += 1
        if data:
            words = [camel(f.target.id) + (f" = {self.ex(f.value)}" if f.value else "") for f in fields]
            self.line(f"constructor({', '.join(words)}) {{")
            self.line(f"  Object.assign(this, {{ {', '.join(camel(f.target.id) for f in fields)} }});")
            self.line("}")
        for item in node.body:
            if isinstance(item, ast.FunctionDef):
                self.line("")
                self.function(item, True)
        self.depth -= 1
        self.line("}")

    def table(self, name: str, value: ast.expr) -> None:
        """A module's constant; a drawing or a table keeps a line for each of its rows."""
        if isinstance(value, ast.Dict) and len(value.keys) > 3:
            self.line(f"export const {name} = {{")
            for key, item in zip(value.keys, value.values):
                text = self.ex(item, 20 if key is None else 0)
                self.line(f"  ...{text}," if key is None else f"  {key.value}: {text},")
            return self.line("};")
        if isinstance(value, ast.Tuple) and len(value.elts) > 3 and isinstance(value.elts[0], ast.Constant) and isinstance(value.elts[0].value, str):
            self.line(f"export const {name} = [")
            for item in value.elts:
                self.line(f"  {self.ex(item)},")
            return self.line("];")
        self.line(f"export const {name} = {self.ex(value)};")

    def module(self, tree: ast.Module) -> str:
        imports = []
        for i, node in enumerate(tree.body):
            if isinstance(node, (ast.Import, ast.ImportFrom)):
                if isinstance(node, ast.ImportFrom) and node.level == 1:
                    names = sorted(camel(item.name) for item in node.names if item.name != "Pose")
                    imports.append(f"import {{ {', '.join(names)} }} from \"./{node.module}.js\";")
            elif isinstance(node, ast.Expr):
                self.comment(node.value.value)
                if i == 0:
                    self.line("@imports")
            elif isinstance(node, ast.FunctionDef):
                self.line("")
                self.function(node)
            elif isinstance(node, ast.ClassDef):
                self.klass(node)
            elif isinstance(node, ast.AnnAssign):
                self.table(node.target.id, node.value)
            elif isinstance(node, ast.Assign):
                target = node.targets[0]
                if isinstance(target, ast.Tuple):
                    self.line(f"export const {self.ex(target)} = {self.ex(node.value)};")
                elif target.id != "Pose":
                    self.table(target.id, node.value)
            else:
                self.fail(node)
        text = "\n".join(self.out)
        needed = [name for name in HELPER_NAMES if name in self.used]
        if needed:
            imports.insert(0, f"import {{ {', '.join(needed)} }} from \"./helpers.js\";")
        used = []
        for item in imports:  # leave out what only the types needed
            names = [name for name in re.findall(r"\w+", item.split("}")[0])[1:] if re.search(rf"(?:^|[^.\w]|\.\.\.){name}\b", text)]
            if names:
                used.append(f"import {{ {', '.join(names)} }} {item.split('} ')[1]}")
        return text.replace("@imports", "\n" + "\n".join(used) + "\n" if used else "")


def signatures() -> dict[str, list[str]]:
    found: dict[str, list[str]] = {}
    for name in MODULES:
        for node in ast.walk(ast.parse((SOURCE / f"{name}.py").read_text(encoding="utf-8"))):
            if isinstance(node, ast.FunctionDef):
                found[node.name] = ["**"] if node.args.kwarg else [arg.arg for arg in node.args.args if arg.arg != "self"]
            elif isinstance(node, ast.ClassDef) and any("dataclass" in ast.unparse(item) for item in node.decorator_list):
                found[node.name] = [item.target.id for item in node.body if isinstance(item, ast.AnnAssign)]
    return found


def generate() -> dict[str, str]:
    known = signatures()
    out = {"helpers.js": HELPERS}
    for name in MODULES:
        body = Port(known).module(ast.parse((SOURCE / f"{name}.py").read_text(encoding="utf-8")))
        out[f"{name}.js"] = f"// Generated from ../../python/desktop_pet/amir/{name}.py by scripts/rig_to_js.py: edit that.\n{body}\n"
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="only say whether the JavaScript is up to date")
    check = parser.parse_args().check
    stale = []
    for name, text in generate().items():
        path = TARGET / name
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            stale.append(name)
            if not check:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(text, encoding="utf-8", newline="\n")
    print(("out of date: " if check else "wrote ") + ", ".join(stale) if stale else "up to date")
    return 1 if check and stale else 0


if __name__ == "__main__":
    sys.exit(main())
