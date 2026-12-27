# 3. Working with strings

A scanner sends `"  ab-042 \n"`. The ticket desk needs the route `AB` and the printed number `042`. We'll clean the text, take it apart and put it back together without losing the zero.

## 3.1 Keep the original

```python
raw = "  ab-042 \n"
code = raw.strip().upper()
print(repr(raw))
print(code, len(code))
```

`\n` represents a line break. `repr` lets you see the spaces and the escape sequence. `strip()` removes whitespace at the two ends. Use `lstrip()` or `rstrip()` to clean only one end. `upper()` capitalizes letters. Its partner `lower()` is useful when comparing typed commands.

A string is **immutable**. Each operation gives you a result to use or save. The original value still contains all the whitespace.

## 3.2 Count from zero

Write one character per square. Start numbering at zero from the left, or at −1 from the right.

![PYTHON indexed from 0 to 5 and from −6 to −1. The slice takes indices 1, 2 and 3, stopping before 4 to give YTH.](../images/slice.svg)

```python
word = "PYTHON"
print(word[0], word[-1])       # P N
print(word[1:4])               # YTH
print(word[:4] + word[4:])     # PYTHON
print(word[::2], word[::-1])   # PTO NOHTYP
```

An index chooses a single character. A slice includes its start and stops **before** its end. Think of cutting at the gaps between squares. The third number sets the step. A negative step moves left. An index past the end fails, but a slice such as `word[4:90]` just stops at the edge.

## 3.3 Recognize a pattern

```python
code = "AB-042"
route, number = code.split("-")
print(route, number)
print("-" in code, "ab" in code)
print("/".join([route, number]))
print(code.replace("AB", "CD"))
print(f"{route:<5} | {number:>5} | {1250.5:,.2f}")
```

Here `split` creates two pieces at the dash. Assigning them to two names works because there are exactly two pieces. `join` puts a separator between the strings in square brackets. `in` checks for a substring and respects case. `replace` creates a revised code.

The last line reserves five spaces for each of the first two fields. `<` aligns the route to the left, `>` aligns the number to the right, and `:,.2f` displays `1,250.50`. None of this changes the stored values.

## 3.4 Check a code before printing it

The desk accepts two uppercase English letters, a dash and three ASCII digits. Try a blank line, an extra dash and a reversed code.

```python
code = "  ab-042 \n".strip().upper()
valid = (len(code) == 6 and code.isascii()
         and code[:2].isalpha() and code[2] == "-"
         and code[3:].isdigit())
print(valid)
```

The checks read from left to right. If the length is wrong, `and` stops before looking up `code[2]`. [Chapter 4](operators.md) explains why that matters.

## Practice

1. **Slice a code.** Extract `"42"` from `"AB-042"` with one positive and one negative slice. Why would `code[-2]` be too short?
2. **Normalize spaces.** Turn `"  blue  sky  "` into `"BLUE-SKY"` even if the gap contains several spaces. Try `split()` without a separator.

[Open the string solutions](../appendices/appendix-e.md#chapter-3)
