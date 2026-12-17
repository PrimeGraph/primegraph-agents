---
name: knowledge-expression-rules-56238785
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Expression rules

### Logic Expression Language — Formal Grammar

Version 1.0.0 — March 2026

This document defines the formal grammar of the Logic Expression Language used within the PrimeGraph Logic DSL.

##### 1.1 Context-Free Grammars

This specification uses two grammars:
- A **lexical grammar** that defines how source characters are translated into tokens (Section 2)
- A **syntactic grammar** that defines how tokens form expressions (Section 3)

##### 1.2 Grammar Notation

| Convention | Meaning |
|------------|---------|
| **BoldName** : | Non-terminal production (left-hand side) |
| `fixed-width` | Terminal symbol (literal token) |
| _ItalicName_ | Reference to another non-terminal |
| _Name_ opt | The referenced non-terminal is optional |
| one of | The right-hand side is a set of single-token alternatives |
| [lookahead ∉ { ... }] | Restriction on the next token |

Productions are written as:

```
NonTerminal :
    Alternative₁
    Alternative₂
```

Each line is an alternative. Symbols on the same line are sequential.

---

#### 2 Lexical Grammar

The lexical grammar defines how a raw expression string is translated into a sequence of tokens.

##### 2.1 Input Modes

An expression field in the DSL has exactly two input modes, determined by the top-level shape of the string:

**ExpressionField** :
    _Literal_
    `${` _Expression_ `}`

**Literal** :
    _IntegerLiteral_
    _DoubleLiteral_
    _StringLiteral_
    _BooleanLiteral_
    _NullLiteral_
    _ListLiteral_
    _ObjectLiteral_

> Anything else — bare arithmetic without a wrapper, text mixed with `${…}` interpolation, `${…}` followed by text, or two `${…}` segments — is a parse error. To embed variable parts inside a string, use string concatenation inside one wrap, e.g. `${"Hello, " + name + "!"}`.

##### 2.1.1 Quotes are syntax, not content

An expression field travels inside a JSON or YAML document, and that document puts quotes around
every string it carries. Those quotes belong to the document. They are not characters of the value,
and the DSL never sees them.

| Written in the payload | The value is | Read by the DSL as |
| --- | --- | --- |
| `"value": "${x}"` | the 4 characters `${x}` | the expression `x` |
| `"value": "\"ready\""` | the 7 characters `"ready"` | the string literal `ready` |
| `"value": "\"${x}\""` | the 6 characters `"${x}"` | rejected — a quote character, then an expression |

The `\"` in the middle row is a JSON escape: it puts a REAL quote character into the value, and that
quote is what makes the value a DSL string literal. That is the only reason to write it. A `${…}`
expression is a value on its own and never carries quote characters around it — adding them does not
"make it a string", it produces a value that is neither a literal nor an expression.

So, per input mode: an expression is `"${…}"` in the payload (outer quotes are the document's), and
a string literal is `"\"…\""` in the payload (inner quotes are the value's). Nothing takes both.

##### 2.2 White Space

**WhiteSpace** :
    `<TAB>`
    `<SP>`
    `<NBSP>`

White space characters are used to separate tokens but are otherwise insignificant.

##### 2.3 Identifiers

**Identifier** :
    _IdentifierStart_ _IdentifierContinue_ opt

**IdentifierStart** :
    _UnicodeLetterCategory_
    `_`

**IdentifierContinue** :
    _IdentifierStart_ _IdentifierContinue_ opt
    _DecimalDigit_ _IdentifierContinue_ opt

**ReservedWord** : one of
    `true` `false` `null` `and` `or` `not` `in`

An _Identifier_ that matches a _ReservedWord_ is tokenized as that keyword, not as an `IDENTIFIER`.

##### 2.4 Numeric Literals

**IntegerLiteral** :
    `0`
    _NonZeroDigit_ _DecimalDigits_ opt

**DoubleLiteral** :
    _DecimalDigits_ `.` _DecimalDigits_

**DecimalDigits** :
    _DecimalDigit_
    _DecimalDigits_ _DecimalDigit_

**DecimalDigit** : one of
    `0` `1` `2` `3` `4` `5` `6` `7` `8` `9`

**NonZeroDigit** : one of
    `1` `2` `3` `4` `5` `6` `7` `8` `9`

##### 2.5 String Literals

**StringLiteral** :
    `"` _DoubleStringCharacters_ opt `"`

**DoubleStringCharacters** :
    _DoubleStringCharacter_ _DoubleStringCharacters_ opt

**DoubleStringCharacter** :
    _SourceCharacter_ but not one of `"` or `\`
    `\` _EscapeSequence_

**EscapeSequence** :
    `"` — literal double-quote
    `\` — literal backslash
    `n` — line feed (U+000A)
    `t` — horizontal tab (U+0009)
    `r` — carriage return (U+000D)

> **Important:** Only double-quoted strings are supported. Single quotes (`'`) are **not** valid string delimiters and will cause a parser error.

> These quotes are characters of the value — in a JSON payload they arrive escaped, `"\"ready\""`. They belong to a string literal only; a `${…}` expression never wears them (§2.1.1).

##### 2.5.1 Template Literal Escapes

A separate escape rule applies inside `` `...` `` template literals (see §3.11). Backticks delimit the template; the two-character sequence `%(` triggers path interpolation. Anything else is literal text.

**TemplateEscapeSequence** :
    `n` — line feed (U+000A) — control char
    `t` — horizontal tab (U+0009) — control char
    `r` — carriage return (U+000D) — control char
    _SourceCharacter_ (any other character) — literal that character

The rule is: **backslash neutralizes the special meaning of the next character.** Three control-character shortcuts (`\n`, `\t`, `\r`) are the standard exceptions; everything else after `\` becomes the literal of that character — `\%` → `%`, `` \` `` → `` ` ``, `\\` → `\`, `\(` → `(`, even `\a` → `a`.

> Lone `%` not followed by `(` is also literal — so `100%`, `30%discount`, `%foo` all render as text without escape. The interpolation trigger is the exact two-character sequence `%(`. To prevent interpolation, escape the `%`: `\%(name)` renders as literal `%(name)`.

> Double-quoted strings (`"..."`) keep their own escape table above; backtick, `%`, and `(` are ordinary characters inside `"..."` and require no escape.

##### 2.6 Boolean and Null Literals

**BooleanLiteral** :
    `true`
    `false`

**NullLiteral** :
    `null`

##### 2.7 Punctuators

**Punctuator** : one of
    `.` `,` `:` `(` `)` `[` `]` `{` `}`
    `+` `-` `*` `/` `%`
    `==` `!=` `<` `>` `<=` `>=`
    `=>`
    `` ` ``  — template literal delimiter (see §3.11)

##### 2.8 Token Summary

| Token | Pattern | Examples |
|-------|---------|----------|
| `INT_LITERAL` | _IntegerLiteral_ | `0`, `42`, `1000` |
| `DOUBLE_LITERAL` | _DoubleLiteral_ | `3.14`, `0.5` |
| `STRING_LITERAL` | _StringLiteral_ | `"hello"`, `"it's \"ok\""` |
| `TRUE` | `true` | |
| `FALSE` | `false` | |
| `NULL` | `null` | |
| `AND` | `and` | |
| `OR` | `or` | |
| `NOT` | `not` | |
| `IN` | `in` | |
| `IDENTIFIER` | _Identifier_ but not _ReservedWord_ | `input`, `x`, `myVar` |
| `DOT` | `.` | |
| `COMMA` | `,` | |
| `COLON` | `:` | |
| `LPAREN` | `(` | |
| `RPAREN` | `)` | |
| `LBRACKET` | `[` | |
| `RBRACKET` | `]` | |
| `LBRACE` | `{` | |
| `RBRACE` | `}` | |
| `PLUS` | `+` | |
| `MINUS` | `-` | |
| `STAR` | `*` | |
| `SLASH` | `/` | |
| `PERCENT` | `%` | |
| `EQ` | `==` | |
| `NEQ` | `!=` | |
| `LT` | `<` | |
| `GT` | `>` | |
| `LTE` | `<=` | |
| `GTE` | `>=` | |
| `ARROW` | `=>` | |
| `TEMPLATE_TEXT` | raw text inside a `` `...` `` template literal (between interpolations) | |
| `TEMPLATE_PATH` | parsed `%(path)` interpolation inside a `` `...` `` template literal; token value carries the path string | `name`, `user.address.city`, `arr[0]`, `map["key"]` |
| `EOF` | end of input | |

---

#### 3 Syntactic Grammar

The syntactic grammar defines how tokens are combined into expressions.

##### 3.1 Expressions

**Expression** :
    _OrExpression_

##### 3.2 Logical Expressions

**OrExpression** :
    _AndExpression_
    _OrExpression_ `or` _AndExpression_

**AndExpression** :
    _NotExpression_
    _AndExpression_ `and` _NotExpression_

**NotExpression** :
    _ComparisonExpression_
    `not` _NotExpression_

##### 3.3 Comparison Expressions

**ComparisonExpression** :
    _ContainmentExpression_
    _ComparisonExpression_ _ComparisonOperator_ _ContainmentExpression_

**ComparisonOperator** : one of
    `==` `!=` `<` `>` `<=` `>=`

**ContainmentExpression** :
    _AdditiveExpression_
    _AdditiveExpression_ `in` _AdditiveExpression_

##### 3.4 Arithmetic Expressions

**AdditiveExpression** :
    _MultiplicativeExpression_
    _AdditiveExpression_ `+` _MultiplicativeExpression_
    _AdditiveExpression_ `-` _MultiplicativeExpression_

**MultiplicativeExpression** :
    _UnaryExpression_
    _MultiplicativeExpression_ `*` _UnaryExpression_
    _MultiplicativeExpression_ `/` _UnaryExpression_
    _MultiplicativeExpression_ `%` _UnaryExpression_

##### 3.5 Unary Expressions

**UnaryExpression** :
    _PostfixExpression_
    `-` _UnaryExpression_

##### 3.6 Postfix Expressions (Member Access, Indexing, Calls)

**PostfixExpression** :
    _PrimaryExpression_
    _PostfixExpression_ `.` `IDENTIFIER`
    _PostfixExpression_ `[` _Expression_ `]`
    _PostfixExpression_ `(` _ArgumentList_ opt `)`

**ArgumentList** :
    _ArgumentItem_
    _ArgumentList_ `,` _ArgumentItem_

**ArgumentItem** :
    _Expression_
    _LambdaExpression_

##### 3.7 Primary Expressions

**PrimaryExpression** :
    _Identifier_
    _IntegerLiteral_
    _DoubleLiteral_
    _StringLiteral_
    _BooleanLiteral_
    _NullLiteral_
    _ListLiteral_
    _ObjectLiteral_
    _TemplateLiteral_
    `(` _Expression_ `)`

##### 3.8 List Literals

**ListLiteral** :
    `[` `]`
    `[` _ElementList_ `]`

**ElementList** :
    _Expression_
    _ElementList_ `,` _Expression_

##### 3.9 Object Literals

**ObjectLiteral** :
    `{` `}`
    `{` _PropertyList_ `}`

**PropertyList** :
    _PropertyDefinition_
    _PropertyList_ `,` _PropertyDefinition_

**PropertyDefinition** :
    _StringLiteral_ `:` _Expression_

> Note: Object keys are always string literals. Computed keys are not supported.

##### 3.10 Lambda Expressions

**LambdaExpression** :
    `(` _ParameterList_ `)` `=>` _Expression_

**ParameterList** :
    `IDENTIFIER`
    `IDENTIFIER` `,` `IDENTIFIER`

> Note: Lambdas accept 1 parameter (item) or 2 parameters — (item, index), except in
> `list.reduce`, where the two are (accumulator, item).
> Lambdas are only valid as arguments to the higher-order `list.*` functions and to
> `object.from_list`.

##### 3.11 Template Literals

A template literal is a backtick-delimited expression that constructs a `string` from alternating text segments and `%(path)` interpolations. Template literals exist only inside the wrapped-expression mode (§2.1) — they are not a top-level input form. Interpolation is **path-only**: concrete value references (identifier, member chain, indexed access). No embedded expressions, no nested templates.

**TemplateLiteral** :
    `` ` `` _TemplateContent_ opt `` ` ``

**TemplateContent** :
    _TemplateChunk_
    _TemplateContent_ _TemplateChunk_

**TemplateChunk** :
    _TemplateTextSegment_
    _PathInterpolation_

**TemplateTextSegment** :
    _TemplateCharacter_ _TemplateTextSegment_ opt

**TemplateCharacter** :
    _SourceCharacter_ but not one of `` ` ``, `\`, or the two-character sequence `%(`
    `\` _TemplateEscapeSequence_  (see §2.5.1)
    `%` [lookahead ≠ `(`]

**PathInterpolation** :
    `%(` _Path_ `)`

**Path** :
    `IDENTIFIER` _PathTail_ opt

**PathTail** :
    `.` `IDENTIFIER` _PathTail_ opt
    `[` _PathIndex_ `]` _PathTail_ opt

**PathIndex** :
    _IntegerLiteral_
    `IDENTIFIER`
    _StringLiteral_

**Type rule:**

```
TemplateLiteral → string    (always)
```

Each `Path` resolves through the standard scope resolver and is implicitly stringified at emit-time using the language's native string-conversion rules for its resolved type (see `string()` in §4.3 — template-interpolation reuses the same conversion paths). Bytes (`format: binary`, written in place or through a model) interpolate as their base64 text and absent bytes as empty text, exactly as `string()` writes them.

**Composition:** templates may not nest, but two templates can be concatenated via `+`, and templates can appear anywhere an expression of type `string` is expected:

```
${`first %(a)` + `second %(b)`}                    — concat two templates
${text.upper(`Hello, %(name)`)}                    — pass template to function
${default(`%(nickname)`, `%(fullName)`)}                       — template as call argument
```

**Examples:**

```
${`Hello, %(name)!`}
${`Order %(orderId) total: %(total)`}
${`Sum: %(a), product: %(b)`}                       — for arithmetic, pre-bind in scope
${`literal backtick \` inside`}
${`literal \%(not-interpolated)`}                  — \% escapes the % so %( is not recognised
${`multi-line
template`}
${`plain text, no interpolation`}
${`100% off`}                                       — % not followed by ( is literal
${`User %(orders[0].items[2].title)`}              — deep indexed/member path
${`Map %(scores["physics"])`}                      — string-key indexing
```

> Anything that looks like a computation inside a path (`%(arr[i + 1])`, `%(len(items))`) is a parse error — pre-compute via step-`assign` and reference the resulting scope variable.

---

##### 4.1 Primitive Types

**Type** :
    `int`
    `double`
    `decimal`
    `string`
    `bool`
    `null`
    `bytes`
    `file`
    `list` `<` _Type_ `>`
    `list`
    `object`
    `external` `(` _TypeRef_ `)`
    `unknown`

> Note: Type annotations are not part of the expression syntax — they exist in the
> `LogicAssignEntry.type` field as `LogicTypeRef` objects. This section defines the
> internal type algebra used by the type resolver.

**JSON Schema mapping for binary types:**

| JSON Schema | Resolved Type |
|-------------|---------------|
| `{ type: 'string', format: 'binary' }` | `bytes` |
| `{ type: 'string', format: 'file' }` | `file` |

`decimal` is the exact decimal the `decimal.*` functions answer; a `decimal` value fits a
`type: number` slot.

`bytes` represents raw binary data (maps to `Uint8Array` in TS, `bytes` in Python, `[]byte` in Go).
`file` represents binary data with metadata: name, MIME type, size (wraps `bytes`).

###### 4.2.1 Arithmetic Operators

```
int     + int     → int
double  + double  → double
string  + string  → string
int     + double  → double     (widening; double + int too)
```

```
int     - int     → int
double  - double  → double
int     - double  → double     (widening)
```

```
int     * int     → int
double  * double  → double
int     * double  → double     (widening)
```

```
int     / int     → int        (truncated toward zero: -7 / 2 == -3)
double  / double  → double
int     / double  → double     (widening)
```

```
int     % int     → int        (sign of dividend: -7 % 2 == -1)
double  % double  → double
int     % double  → double     (widening)
```

Mixing `int` and `double` in arithmetic needs no cast: the result is `double`, and every
operation with a `double` side is computed exactly (`0.1 + 0.2 == 0.3`). Any other mix is
rejected — `Operator '+' requires numeric operands, got string and int`; `+` on `bytes` is
rejected with a pointer to `bytes.concat()`, and no arithmetic operator takes a `file`.

###### 4.2.2 Unary Minus

```
- int    → int
- double → double
```

###### 4.2.3 Comparison Operators

```
T == T    → bool    (T must be the same type on both sides)
T != T    → bool
T == null → bool    (a `null` on either side compares with any type)
```

`==` and `!=` do NOT widen: `int == double` is rejected with `Operator '==' requires same
type, got int and double` — convert one side with `int(...)` or `double(...)`. The one
cross-type exception is a `format: uuid` value against a plain string (§4.3.2).

`==` and `!=` perform **deep structural equality** for `object`, `list`, `bytes`, and `file`.

```
int    < int     → bool
double < double  → bool
int    < double  → bool      (widening)
date   < date    → bool      (same instant format on both sides; date-time likewise)
string < string  → ERROR     (text does not order)
```

Same rule for `>`, `<=`, `>=`.

###### 4.2.4 Logical Operators

```
bool and bool → bool
bool or  bool → bool
not bool      → bool
```

###### 4.2.5 Containment Operator

```
T    in list<T>  → bool      (element containment; T must compare with the items under `==`)
string in object → bool      (key containment)
string in string → bool      (substring containment)
```

##### 4.3 Type Rules for Global Functions

```
int(v)              : (string | int | double | decimal | bool) → int
double(v)           : (string | int | double | decimal | bool) → double
string(v)           : (any) → string
bool(v)             : (any) → bool
len(v)              : (string | list | object | bytes) → int
type(v)             : (any) → string
default(v, fallback): (T | null, T) → T
range(start, end)       : (int, int) → list<int>
wait(ms)            : (int) → void
```

> **`int(v)`**: `int(3)` noop; `int(3.7)` truncates toward zero; `int("5")` parses; `int(true)` → 1, `int(false)` → 0.
> **`double(v)`**: `double(3.14)` noop; `double(3)` widens; `double("3.14")` parses; `double(true)` → 1.0, `double(false)` → 0.0.
> **`string(v)`**: Converts any value to its string representation. Objects and lists produce JSON strings. An absent value converts to its zero: `""` for text, bytes and every other value, `"0"` for an absent `integer` or `number`, `"false"` for an absent `boolean`. A value typed by a model that names a scalar (a string, number, integer, boolean or enum model) gives the same text as the same inline schema.
> **`bool(v)`**: JS-style falsy semantics — `0`, `0.0`, `""`, `null`, `false` → false; everything else → true.
> **`range(start, end)`**: returns a list of integers from `start` (inclusive) to `end` (exclusive). range(0, 5) → [0, 1, 2, 3, 4]. range(3, 3) → []. range(5, 0) → [].
> **`wait(ms)`**: pauses execution for `ms` milliseconds. Returns `void` — use inside an `assign` entry whose target is a discard variable, or in any expression context where the return value is not consumed.

###### 4.3.1 `default(value, fallback)` — the only way to read a nullable value

A nullable value cannot flow into a slot that is not itself nullable. Assigning one —
into a required field of an object literal, a call input, a return value — is rejected
with `Cannot assign a nullable value to a non-null target` (or `… to non-null field 'F'`). A variable
is the one slot that bends: its FIRST assignment lets it inherit the nullability of the
value, so `x = input.nickname` declares a nullable `x`. A later reassignment of a
non-nullable variable with a nullable value is refused (`Nullability mismatch: …`).
`default(value, fallback)` is what removes the null: it returns `value` when it is present
and `fallback` when it is not, and its result type is the non-nullable `T`.

Two rules bound its use, both enforced:

- The value must actually be able to be null. Wrapping a required, non-nullable value is
  rejected with `default(value, fallback) has nothing to drop: the value is 'V', which is
  required and not nullable, so it can never be null` — read the value directly, or, if it
  really can be absent, declare the slot it comes from as `nullable`.
- The fallback must be a value of the SAME type as the value. A fallback of another type is
  rejected with `Fallback of default(value, fallback) is not a value of 'V'` — the fallback
  stands in for the value, so it has to be one. The empty text is no `uuid`, `date` or
  `date-time`, so `default(input.orderId, "")` is refused for such a value.

For a `uuid`, `date` or `date-time` that may be absent, pick the form by what is needed:
its text is `${string(input.orderId)}` (`""` when absent), its presence is
`${input.orderId != null}`, and a value of the same type needs a real one as the fallback
(`default(input.orderId, input.parentId)`, `default(input.at, time.timestamp())`). Never test
presence with `== ""`: a formatted value is never the empty text.

For a value that declares no type (`any`), the fallback must be there: one that may be null or
absent itself is refused, so give it a fallback of its own —
`${default(input.raw, default(input.day, time.timestamp()))}`. `default(input.raw, null)` fits
only a slot that is nullable.

READING through a nullable value is the same rule. `a.b` where `a` may be null is rejected
with `Cannot access property 'b' on a nullable value — wrap it in default(value, fallback)
to provide a non-null fallback.`, and a field that is simply absent from its parent's
`required` list gives the same message with `on an optional value`. Coalesce first, then
read: `${default(input.profile, {}).name}`.

An OPERATOR reads its operands too. `+` `-` `*` `/` `%`, unary `-`, `<` `<=` `>` `>=`, `and`, `or`
and `not` refuse an operand that may be null or absent with `Cannot apply operator '<' on a nullable
value: input.qty is declared as integer and may be null, …` (`an optional value … may be left out`
for a field absent from its parent's `required`); the message ends with the `default(...)` to write. Wrap the OPERAND, not the result:
`${default(input.qty, 0) + 1}`, `${default(input.active, false) and input.ready}` — in
`${default(input.qty + 1, 0)}` the `+` still reads the absent `qty`. A test against `null`
beside it changes nothing: `${input.qty != null and input.qty > 0}` is refused, write
`${default(input.qty, 0) > 0}`. `==`, `!=` and `in` take an absent value as it stands.

A FUNCTION reads its arguments as well: a parameter that declares its type refuses a value that may
be null or absent with `Cannot pass an optional value to 'text.len': input.nick is declared as string
but may be left out, …`. Wrap the ARGUMENT: `${text.len(default(input.nick, ""))}`. The conversions
`int(v)`, `double(v)`, `string(v)` and `bool(v)` read an absent value as the zero of its type, and
`type(v)` and `json.marshal(v)` take it as it stands. A header, query parameter or cookie that is not `required` may be absent too, the headers a
security scheme brings among them: `${text.substring(default(request.headers.Authorization, ""), 7, 20)}`.

A WRITE builds on the value it is handed, so `object.set`, `object.merge` and `object.delete` refuse
a first argument that may be null or absent with `Cannot write through an optional value:
object.set builds on input.user.address, which is declared as object but may be left out — …`;
write `object.set(default(input.user.address, {}), "city", "x")`.

A `$ref` to a model that declares `nullable: true` is a nullable value like any other, through an
alias of it as well. A model that names a scalar IS that scalar: operators and the `text`, `math`,
`time` and `bytes` functions take it exactly as the same schema written in place, an enumeration
included (its case is read as its value).

###### 4.3.2 Assignment failures worth knowing before you write

Everything below surfaces as the tail of a `Cannot assign …` message. They are the five
mismatches that actually come up:

- **An enumerated slot takes a declared member, never a free string.**
  `Enum mismatch: a plain string is not assignable to an enumerated slot that admits only
  [a, b] — write one of these members, or declare the source with the same enum`. Assigning a wider enum into a narrower one gives
  `Incompatible enum values: [x] not in expected enum`. Never invent a member: read the
  declared list and use one of it.
- **An untyped value cannot fill a typed slot.** `Type "any" is not assignable to "T" — the
  source declares nothing about what it holds; declare its element type or build the value
  with declared elements`. This is what an unbound generic or a freeform object produces —
  give the source a type instead of casting the problem away.
- **A uuid compares with text.** `==`, `!=` and `in` take a `format: uuid` value and a plain
  string on either side and compare the canonical lowercase text of the uuid —
  `${input.id == auth.uid}`, `${input.id in input.names}`. A comparison with a uuid on either
  side is case-insensitive: both sides compare as lowercase text, so `"3F25…"` equals the same
  uuid written in lowercase. The text of a uuid is always lowercase: it is decoded, stored,
  serialised and rendered (`string(id)`, concatenation) as lowercase text in every language. Ordering a uuid against text, and comparing a `date` /
  `date-time` with text, stay refused.
- **A rich format is its own type.** A plain string does not fit a `format: uuid` /
  `date-time` slot: `Incompatible format: "A" vs "B"`, or `"A" is not assignable to
  "format: B" — declare the source as "format: B" or convert it explicitly`. Declare the
  format where the value is produced. A text WRITTEN OUT in the form of the format is that
  format and fits: `"2026-01-02"` a `date`, `"2026-01-02T03:04:05Z"` a `date-time`,
  `"6f1c2a8e-4b1d-4c55-9a0e-2d6b1f3e7c90"` a `uuid` — in a field, a list item, a variable, the
  input of a call and a returned value, and alike where the slot names a model that is such a
  text (`BirthDay: { type: string, format: date }`) or a list of them. A uuid written in
  capitals is held in lower case. `date` and `date-time` are two such types over one
  carrier: neither assigns to the other directly — cross with `time.to_date(...)` /
  `time.to_datetime(...)`, which retype the value without touching it.
- **Bytes and text never mix.** `format: binary` (`bytes`) and `format: file` (`file`) are
  native values with no text form of their own, so no string fits them and they fit no string
  slot — plain, `byte`, `uuid` or a date — at any depth: a field, a list item, a map value.
  The call says what the text is: `bytes.from_base64(text)` / `bytes.to_base64(raw)`, or
  `bytes.from_string` / `bytes.to_string` for the characters; a file crosses through
  `file.data(doc)` and `file.new(raw, name, mime_type)`. An empty string is no placeholder
  for bytes: write `${default(input.raw, bytes.from_base64(""))}`. `format: byte` is base64
  TEXT, so it assigns to and from a plain string and takes the same calls to become bytes.
- **A plain `{ type: object }` declares no fields.** It is passed on whole; reading a field of
  it, `page.items` or `page["items"]`, is refused with `Property 'items' does not exist on type
  object`. Declare the fields in its schema to read them.
- **Objects are compared field by field.** A freeform object cannot fill a declared one
  (`Object type without properties is not assignable to object with defined properties`), a
  field the target requires may not be optional in the source (`Field "F" is required in
  actual but optional in expected`), a value must match one branch of a union (`No matching
  variant in oneOf`), and every `$ref` on both sides has to resolve (`Cannot resolve $ref
  "R"`, `Cannot resolve allOf member`).

Nullability is checked structurally too, so the same `default(value, fallback)` remedy
appears as `Nullability mismatch: cannot assign an optional or nullable value to …`.

###### 4.4.1 `math`

```
math.abs(x)         : (int) → int | (double) → double
math.min(a, b)      : (int, int) → int | (double, double) → double
math.max(a, b)      : (int, int) → int | (double, double) → double
math.floor(x)       : (double) → int
math.ceil(x)        : (double) → int
math.round(x)       : (double) → int
math.pow(base, exp) : (int | double, int | double) → double
math.random()            : () → double
math.random_int(min, max): (int, int) → int
math.sqrt(x)             : (double) → double
math.log(x)              : (double) → double
```

> `math.pow` accepts mixed `int`/`double` arguments (type-widening exception).
> `math.random`: returns a random double in [0, 1).
> `math.random_int`: returns a random integer in [min, max] inclusive.

###### 4.4.2 `decimal`

All `decimal` arithmetic and comparison functions accept `int`, `double` and `decimal`
arguments, mixed. `decimal.parse` takes text only. Every arithmetic result is a `decimal`,
which fits a `type: number` slot.

```
decimal.add(a, b)         : (numeric, numeric) → decimal
decimal.sub(a, b)         : (numeric, numeric) → decimal
decimal.mul(a, b)         : (numeric, numeric) → decimal
decimal.div(a, b)         : (numeric, numeric) → decimal
decimal.eq(a, b)          : (numeric, numeric) → bool
decimal.gt(a, b)          : (numeric, numeric) → bool
decimal.gte(a, b)         : (numeric, numeric) → bool
decimal.round(v, scale)   : (numeric, int) → decimal
decimal.from_double(v)    : (double) → decimal
decimal.parse(text)       : (string) → decimal
```

(`numeric` here is `int | double | decimal`.)

> `decimal.parse` reads the exact decimal a string carries — no float step, so
> nothing is lost on the way in. Text that is not a decimal number raises
> `DECIMAL_PARSE_FAILED` rather than answering a zero no caller can tell from a
> real 0.

###### 4.4.3 `text`

```
text.upper(s)                    : (string) → string
text.lower(s)                    : (string) → string
text.trim(s)                     : (string) → string
text.len(s)                      : (string) → int
text.split(s, delim)             : (string, string) → list<string>
text.join(l, delim)              : (list<string>, string) → string
text.starts_with(s, prefix)      : (string, string) → bool
text.ends_with(s, suffix)        : (string, string) → bool
text.contains(s, sub)            : (string, string) → bool
text.replace(s, old, new)        : (string, string, string) → string
text.substring(s, start, end)    : (string, int, int) → string
text.index_of(s, sub)            : (string, string) → int
text.match_regex(s, pattern)     : (string, string) → bool
text.find_all_regex(s, pattern)  : (string, string) → list<string>
text.replace_regex(s, pat, repl) : (string, string, string) → string
text.uuid(value?)              : (string | uuid)? → uuid
text.pad_start(s, len, char)   : (string, int, string) → string
text.pad_end(s, len, char)     : (string, int, string) → string
text.repeat(s, n)              : (string, int) → string
text.capture_regex(s, pattern) : (string, string) → list<string>
text.split_regex(s, pattern)   : (string, string) → list<string>
```

> `text.substring`: `end` is exclusive. `text.substring("hello", 1, 3)` → `"el"`.
> `text.index_of`: returns `-1` when not found.
> All string operations use Unicode code point semantics.
> Regex patterns must be PCRE-compatible.
> `text.uuid`: with no argument it mints a random UUID v4. With a value it NAMES that text a
> uuid rather than minting one — the cast a plain string needs to reach a `format: uuid` slot,
> since a rich format flows into a plain-string slot but never the other way round. Passing a
> value that is already a uuid is the identity.
> `text.pad_start`: pads string from the start to reach target length.
> `text.pad_end`: pads string from the end to reach target length.
> `text.capture_regex`: returns list of captured groups from first match.
> `text.split_regex`: splits string by regex pattern.

###### 4.4.4 `list`

```
list.len(l)              : (list) → int
list.contains(l, item)   : (list, any) → bool
list.concat(a, b)        : (list, list) → list
list.prepend(l, item)    : (list, any) → list
list.append(l, item)     : (list, any) → list
list.slice(l, start, end): (list, int, int) → list
list.reverse(l)          : (list) → list
list.sort(l)             : (list) → list
list.set(l, index, value): (list, int, any) → list
list.unique(l)                       : (list) → list
list.zip(a, b)                       : (list, list) → list
```

> `list.slice`: `end` is exclusive.
> `list.sort`: ascending order of a list that declares its elements as `int`, `double`, `string`
> (text, `uuid`, enumerated text) or one of `date` / `date-time`, none of them nullable. Any other
> element is refused: `Function 'list.sort' cannot order a list of T`. A `decimal` is text, so
> sort by `double(...)` values instead.
> `list.set`: returns a new list with the element at `index` replaced by `value`.

###### 4.4.5 `list` — Higher-Order Functions

```
list.map(l, fn)        : (list<T>, (T) → R) → list<R>
list.filter(l, fn)     : (list<T>, (T) → bool) → list<T>
list.find(l, fn)       : (list<T>, (T) → bool) → T | null
list.find_index(l, fn) : (list<T>, (T) → bool) → int
list.every(l, fn)      : (list<T>, (T) → bool) → bool
list.some(l, fn)       : (list<T>, (T) → bool) → bool
list.flat_map(l, fn)   : (list<T>, (T) → list<R>) → list<R>
list.reduce(l, fn, initial) : (list<T>, (A, T) → R, A) → R
```

> `list.reduce`: applies fn to accumulate a single value from the list. Lambda receives
> (accumulator, current). The RESULT TYPE FOLLOWS THE LAMBDA BODY, not the initial value: an
> `int` initial over a list of `double` accumulates to `double`, because the body widens. The
> accumulator slot, the lambda signature and the returned value have to agree under a
> strict-typed target, and the body is what decides.

Lambda parameter types:
- Single parameter `(item)`: type is the element type `T` of the list
- Two parameters `(item, index)`: `item` is `T`, `index` is `int`

> `list.find_index`: returns `-1` when no element matches.
> `list.flat_map`: lambda body must return `list`.

###### 4.4.6 `object`

```
object.get(m, key)     : (object, string) → T       (schema-resolved, or unknown)
object.has(m, key)     : (object, string) → bool
object.keys(m)         : (object) → list<string>
object.values(m)       : (object) → list
object.merge(a, b)     : (object, object) → object
object.delete(m, key)  : (object, string) → object
object.set(m, key, value)  : (object, string, any) → object
object.from_list(l, keyFn)  : (list, (any) → string) → object
```

> On an object literal, `set`, `merge` and `delete` answer the literal with those keys written or
> dropped, so a new key is declared from then on; a key known only at run time makes it a free-form object.
> `object.set`: returns a new object with `key` set to `value`. Does not mutate the original. If key exists, it is replaced; if not, it is added.
> `object.from_list`: creates an object from a list using keyFn to extract the key from each element.

###### 4.4.7 `json`

```
json.marshal(value) : (any) → string
json.unmarshal(s)   : (string) → unknown
```

> `json.marshal`: serializes any value to a JSON string. A value that holds a `format: file` is
> rejected, as it is in `string(value)` and in an HTTP body sent as JSON: write
> `bytes.to_base64(file.data(doc))` instead.
> A value held as `any` is written by the form of its own type; a `date` held as `any` may be
> written as the instant of its midnight, so declare the field where the day alone matters.
> `json.unmarshal`: parses a JSON string. Returns `unknown` — specify type in assign entry for type safety, otherwise runtime error on type mismatch.

###### 4.4.8 `b64`

```
b64.encode(s) : (string) → string
b64.decode(s) : (string) → string
```

> Base64 encoding and decoding.

###### 4.4.9 `url`

```
url.encode(s) : (string) → string
url.decode(s) : (string) → string
```

> URL percent-encoding and decoding.

###### 4.4.10 `time`

```
time.now()               : () → string (adapts to an instant receiver)
time.timestamp()         : () → date-time (lands in a date slot too)
time.from_millis(ms)     : (int) → date-time (lands in a date slot too)
time.to_date(ts)         : (date | date-time) → date
time.to_datetime(ts)     : (date | date-time) → date-time
time.to_millis(ts)       : (date | date-time) → int
time.format(ts, pattern) : (date | date-time, string) → string
time.parse(s, pattern)   : (string, string) → int
time.add(ts, duration)   : (date | date-time, string) → the same instant format
```

> `time.now`: returns current time as ISO 8601 string. Receiver-polymorphic:
> writing it into a `format: date` / `format: date-time` slot is allowed, and
> the text takes the layout the slot expects (`format: date` gets the day
> alone). Prefer `time.timestamp()` for instant slots — it hands over the
> instant itself with no text round-trip.
> `time.timestamp`: returns the current instant itself — the platform's own
> timestamp value, which is what a `format: date` / `format: date-time` field
> stores. Receiver-polymorphic: it is `date-time` by default and lands in a
> `format: date` slot as-is (the carrier is the same; only the static type
> follows the slot).
> `time.to_date` / `time.to_datetime`: the ONLY way to move a stored value
> between the two instant formats. Each is a pure retype for the static
> analysis — the runtime value passes through unchanged, because both formats
> ride one carrier. After the conversion the value assigns and compares as the
> target format: `time.to_date(order.createdAt)` is the order's day.
> `time.format`: renders an instant as text using the given pattern.
> `time.from_millis` / `time.to_millis`: move between an instant and Unix
> milliseconds, for arithmetic the namespace does not cover.
> `time.parse`: parses a time string into Unix milliseconds.
> `time.add`: shifts an instant by a duration (e.g., "1h", "30m", "7d") and
> answers with an instant of the same format. A negative duration subtracts:
> `time.add(ts, "-1d")`.

###### 4.4.10.1 The duration dialect (`time.add`)

The `duration` argument of `time.add` is a string literal with a grammar of its
own, checked at edit time — without that check a typo would only surface as a
runtime `DURATION_PARSE_FAILED` on a value that was fixed when the graph was
written. Two dialects are accepted, and both may carry a leading `-`, which
subtracts.

**Short dialect** — one or more `<number><unit>` pairs, concatenated with no
separator. The units are read LONGEST FIRST, so `mo` is never read as `m`
followed by a stray `o`:

| unit | means |
| --- | --- |
| `ms` | milliseconds |
| `s` | seconds |
| `m` | minutes |
| `h` | hours |
| `d` | days |
| `w` | weeks |
| `mo` | calendar months |
| `y` | calendar years |

`y` and `mo` are CALENDAR steps rather than fixed spans, so their counts must be
whole: `"1.5mo"` is rejected with `a month count must be whole, got "1.5"`.
Every other unit accepts a decimal number.

**ISO 8601 dialect** — a leading `P` (either case) followed by at least one
component: `"P1D"`, `"PT1H30M"`, `"P2W"`, `"P1Y6M"`, `"PT0.5S"`. At most one
`T` is allowed, `H` may only appear after the `T`, a number without a designator
is rejected (`"…" has no unit — every number needs a designator`), and the year
and month counts must be whole here too. Before the `T`, `M` means months;
after it, minutes.

```
${time.add(input.createdAt, "30m")}        accepted — 30 minutes
${time.add(input.createdAt, "1h30m")}      accepted — pairs concatenate
${time.add(input.createdAt, "-7d")}        accepted — leading minus subtracts
${time.add(input.createdAt, "3mo")}        accepted — three calendar months
${time.add(input.createdAt, "P1DT12H")}    accepted — ISO 8601, one day and a half
${time.add(input.createdAt, "1M")}         rejected — "M" is not a short unit
${time.add(input.createdAt, "1.5mo")}      rejected — a month count must be whole
${time.add(input.createdAt, "P")}          rejected — needs at least one component
${time.add(input.createdAt, "PT1H2T")}     rejected — at most one "T"
```

###### 4.4.10.2 The time-pattern dialect (`time.format`, `time.parse`)

The `pattern` argument of `time.format` and `time.parse` has its own token set,
also checked at edit time — and here the check is the only thing standing
between an author and a silently wrong output. An unrecognised token is NOT a
runtime error: the formatter prints whatever it does not recognise literally, so
a pattern borrowed from another language, `"yyyy-MM-dd"`, prints `yyyy-03-dd`
and looks like a working call until someone reads the output.

The fields are spelled exactly like this, longest first so `SSS` is never read
as `ss` plus a stray `S`:

| token | field | width |
| --- | --- | --- |
| `YYYY` | year | 4 digits |
| `MM` | month | 2 digits |
| `DD` | day of month | 2 digits |
| `HH` | hour, 24-hour clock | 2 digits |
| `mm` | minute | 2 digits |
| `ss` | second | 2 digits |
| `SSS` | millisecond | 3 digits |
| `Z` | zone — `Z` or a signed offset | `Z`, `+HH:MM`, `+HHMM` |

Three whole-pattern names stand in for a complete layout and may not be mixed
with tokens: `ISO` and `ISO_DATE_TIME` both expand to `YYYY-MM-DDTHH:mm:ss.SSSZ`,
and `ISO_DATE` expands to `YYYY-MM-DD`.

Everything that is not a token passes through as literal text — separators,
punctuation, spaces — with ONE exception: `T` is literal too, which is what lets
the canonical instant be written `YYYY-MM-DDTHH:mm:ss.SSSZ`. Any OTHER letter,
and any digit, is a mistake and is rejected with `"<c>" is not part of a time
pattern`, because letters are how fields are spelled and digits are how another
language spells its layout.

Formatting and parsing are locale-independent and anchored to UTC. On parse, a
pattern with no `Z` reads the text as UTC; fields the pattern omits default to
`1970-01-01T00:00:00.000`; and text that does not match raises a catchable
`TIME_PARSE_FAILED` rather than collapsing to epoch zero.

```
${time.format(ts, "YYYY-MM-DD")}                  accepted — a calendar day
${time.format(ts, "YYYY-MM-DDTHH:mm:ss.SSSZ")}    accepted — the canonical instant
${time.format(ts, "ISO_DATE_TIME")}               accepted — the same, named
${time.format(ts, "HH:mm")}                       accepted — a clock time
${time.parse(input.raw, "YYYY-MM-DD HH:mm:ss")}   accepted — a space separator
${time.format(ts, "yyyy-MM-dd")}                  rejected — "y" and "d" name no field
${time.format(ts, "2006-01-02")}                  rejected — a digit is another language's layout
${time.format(ts, "MMM D, YYYY")}                 rejected — no 3-letter month, no 1-digit day
${time.format(ts, "-")}                           rejected — names no field at all
```

###### 4.4.11 `hash`

```
hash.md5(s)             : (string) → string
hash.sha256(s)          : (string) → string
hash.hmac_sha256(s, key): (string, string) → string
```

> All hash functions return hex-encoded strings.
> `hash.hmac_sha256`: HMAC-SHA256 using the provided key.

###### 4.4.12 `bytes`

```
bytes.from_base64(s)       : (string) → bytes
bytes.to_base64(b)         : (bytes) → string
bytes.from_hex(s)          : (string) → bytes
bytes.to_hex(b)            : (bytes) → string
bytes.from_string(s)       : (string) → bytes
bytes.to_string(b)         : (bytes) → string
bytes.slice(b, start, end) : (bytes, int, int) → bytes
bytes.concat(b1, b2)       : (bytes, bytes) → bytes
```

> `bytes.from_base64`: decodes a base64-encoded string into raw bytes.
> `bytes.to_base64`: encodes raw bytes as a base64 string.
> `bytes.from_hex`: decodes a hex string into raw bytes.
> `bytes.to_hex`: encodes raw bytes as a hex string.
> `bytes.from_string`: encodes a UTF-8 string into raw bytes.
> `bytes.to_string`: decodes raw bytes as a UTF-8 string.
> `bytes.slice`: `end` is exclusive.
> `bytes.concat`: concatenates two byte sequences.

###### 4.4.13 `form`

```
form.field(name, value)        : (string, string) → bytes
form.file(name, file)          : (string, file) → bytes
form.build(boundary, parts)    : (string, list<bytes>) → bytes
```

> `form.field`: builds a multipart text field part.
> `form.file`: builds a multipart file part with Content-Disposition and Content-Type.
> `form.build`: concatenates parts with boundary separators. Returns the complete multipart body.

###### 4.4.14 `file`

```
file.new(data, name, mimeType) : (bytes, string, string) → file
file.name(f)                   : (file) → string
file.mime_type(f)              : (file) → string
file.size(f)                   : (file) → int
file.data(f)                   : (file) → bytes
```

> `file.new`: constructs a file from bytes, a filename, and a MIME type.
> `file.name`: returns the filename.
> `file.mime_type`: returns the MIME type string.
> `file.size`: returns the size in bytes.
> `file.data`: extracts the raw bytes from the file.

###### 4.4.15 `log`

```
log.info(msg)    : (string) → void
log.warning(msg) : (string) → void
log.error(msg)   : (string) → void
```

> Logging side-effects. The expression's resolved type is `void`; use only inside step actions where the expression's return value is discarded (`assign` to a discard, or in fire-and-forget contexts).

---

#### 5 Operator Precedence

Ordered from lowest (evaluated last) to highest (evaluated first):

| Level | Operators | Associativity | Production |
|-------|-----------|---------------|------------|
| 1 | `or` | left-to-right | _OrExpression_ |
| 2 | `and` | left-to-right | _AndExpression_ |
| 3 | `not` | prefix (right-to-left) | _NotExpression_ |
| 4 | `==`  `!=`  `<`  `>`  `<=`  `>=` | left-to-right | _ComparisonExpression_ |
| 5 | `in` | non-associative | _ContainmentExpression_ |
| 6 | `+`  `-` | left-to-right | _AdditiveExpression_ |
| 7 | `*`  `/`  `%` | left-to-right | _MultiplicativeExpression_ |
| 8 | unary `-` | prefix (right-to-left) | _UnaryExpression_ |
| 9 | `.`  `[]`  `()` | left-to-right | _PostfixExpression_ |

All six comparison operators share ONE level (§3.3): `a == b < c` groups as `(a == b) < c`.

---

#### 6 Expression Context Constraints

Certain DSL fields impose constraints on the expression type:

| DSL Field | Required Type | Description |
|-----------|---------------|-------------|
| `LogicSwitchCase.condition` | `bool` | Branch condition |
| `LogicRetryConfig.predicate` | `bool` | Retry predicate (implicit `error` in scope) |
| `LogicForAction.in` | `list` | Iteration source |
| `LogicRaiseAction.code` | `string` | Error code |
| `LogicRaiseAction.message` | the type `ref` declares, or `string` when the raise has no `ref` | Error payload |
| `LogicHttpAction.url` | `string` | Request URL |
| `LogicHttpAction.headers.*` | `string` | Header values |
| `LogicHttpAction.headers.Content-Type` | `string` | Content-Type; required when body is `bytes` or `file`; a bare literal is checked against the list in §6.1 |
| `LogicHttpAction.body` | any | Request body; Content-Type must match body type |
| `LogicAssignEntry.value` | compatible with `type` | Variable value |
| `LogicCallAction.input` | compatible with callee `.input` | Block invocation input |
| `LogicCallbackAction.input` | compatible with callback `.input` | Callback invocation input |
| `LogicReturnAction.value` | compatible with block `.output` | Return value (optional — absence = void) |

##### 6.1 HTTP Content-Type Validation

When `LogicHttpAction.body` is present and its type resolves (not `any`/`unknown`), the
`Content-Type` header (its key matched in any letter case) is validated:

**Rule 1:** If body resolves to `bytes` or `file`, a `Content-Type` header must be present:
`body of type 'bytes' requires a Content-Type header`. Other body types may omit it.

**Rule 2:** The VALUE is checked only when the header is a bare string literal —
`Content-Type: '"text/plain"'`. A wrapped or computed value (`'${"…"}'`,
`'${"multipart/form-data; boundary=" + b}'`) is not checked at all. A bare literal is
compared as a WHOLE string, case-sensitive, against this list, and must fit the body type:

| Content-Type | Compatible body types |
|-------------|----------------------|
| `application/json` | object, list, string, int, double, decimal, bool, external |
| `application/octet-stream` | bytes, file |
| `multipart/form-data` | bytes (built via `form.build()`) |
| `text/plain` | string |
| `application/x-www-form-urlencoded` | string |
| `application/xml` | string |

**Rule 3:** A bare literal outside the list is REJECTED, not tolerated:
`unknown Content-Type 'C' — expected one of: …`. Parameters count as part of the value, so
`'"application/json; charset=utf-8"'` and `'"multipart/form-data; boundary=b1"'` are
rejected as unknown.

**Rule 4:** A multipart body needs its boundary in the header, so write that header wrapped,
with the same boundary `form.build` was given:
`Content-Type: '${"multipart/form-data; boundary=boundary-1"}'`. The wrapped value skips
the check of Rule 2 — keeping the boundary and the body type in step is on the author.

**Rule 5:** No body = no Content-Type validation.

---

##### 7.1 Block Scope

Each block has a **flat scope** — a single `Map<string, Type>` containing all accessible variables:

| Source | Variable | Type |
|--------|----------|------|
| Block signature | `input` | from `LogicBlock.input` |
| `assign` entry | declared `name` | from `LogicAssignEntry.type`, or inferred from value |
| `call` action | `result` | from callee block `.output` |
| `callback` action | `result` | from callback definition `.output` |
| `http` action | `result` | `{ status: int, body: string, headers: object }` — `body` is the raw response text |
| `for` action | `value` | element type of `in` list |
| `for` action | `index` (opt) | `int` |
| `catch` config | `errorName` | `{ code: string, payload: <catch.errorType> }` |
| `retry` predicate | `error` (implicit) | `{ code: string, payload: <catch.errorType> }`, the payload `unknown` when the `try` declares no `catch` |

Two identifiers are always in scope and come from no source above — they are resolved by the
type system itself, not looked up in the map:

| Identifier | Type | Notes |
|--------|------|-------|
| `env` | environment lookup | `env.NAME` and `env["NAME"]` are always non-optional `string` |
| `void` | `void` | the no-value literal — write `${void}` for a call that takes no input |

###### 7.1.1 `env` — the environment lookup

`env` is not a variable and is never declared. It is a bare identifier the resolver
special-cases, and it behaves as one thing only: a lookup that answers a **string**.

- `env.API_KEY` and `env["API_KEY"]` are the same lookup, both typed `string`, both
  **non-optional**. A key that is not set at runtime reads as the empty string, never `null`.
- Because the result is never null, `default(env.API_KEY, "")` is refused —
  `default(value, fallback) has nothing to drop`. Read the value directly and compare it to
  `""` when you need to know whether it was set.
- The bracket key must be a `string`. A number or a variable of another type is rejected with
  `env[] key must be string, got <T>`.
- Nothing is declared about which names exist, so there is no unknown-key error: any name
  resolves, and a name you never set simply reads empty.
- The values are the project's variables and secrets for the environment the code is
  deployed to, and the read is the same for both kinds. Only the delivery differs: a backend
  deployed to Firebase Functions gets its variables from the package `.env` and its secrets
  from Secret Manager, which the deployed functions declare on their own; Supabase and Convex
  receive both kinds as the platform's environment variables.

```
${env.STRIPE_BASE_URL + "/v1/charges"}      // string concatenation — fine, env.X is a string
${env["FEATURE_" + input.flag]}             // computed key — fine, the key expression is a string
${text.len(env.API_KEY) > 0}                // the way to ask "is it set?"

${default(env.API_KEY, "")}                 // rejected — env.API_KEY can never be null
${env[3]}                                   // rejected — env[] key must be string, got int
${env.TIMEOUT_MS + 1}                       // rejected — env.TIMEOUT_MS is a string, not a number
```

The last one is the trap worth remembering: everything out of `env` is text. A numeric
setting has to be converted (`int(env.TIMEOUT_MS)`) before it can be used as a number.

The error binding is never the payload on its own — it is the whole error projected onto
`{ code, payload }`, and both parts are always present:

- `errorName.code` — the error code (`string`), e.g. `"OVER_LIMIT"`; branch on it with `switch`
  or `if`.
- `errorName.payload` — the data, typed by `catch.errorType`. A typed object payload is read
  field-by-field: `errorName.payload.reason`, never `errorName.reason`.
- A `catch` handles an error only when what arrived matches `errorType`; otherwise its steps do
  not run and the error travels on unchanged. A non-DSL error (an SDK call that fails, a network
  failure) arrives as `code = "INTERNAL_ERROR"` with the payload `{ code, message }`, so only a
  `void` `errorType` (which takes every error) or an object type that `{ code: string, message:
  string }` satisfies catches it — a `string` `errorType` does not.
- A `raise` fills both parts: `raise.code` → `code`, `raise.message` → `payload` (typed by
  `raise.ref`, or `string` when the raise has no `ref`).

##### 7.2 Variable Rules

1. Variables can be **reassigned** — the type is fixed at first declaration and cannot change
2. First assign = **declaration**: type is optional (inferred from value if omitted)
3. Subsequent assigns = **reassignment**: type must NOT be specified
4. Data structures (lists, objects) are **immutable** — use `list.set()` / `object.set()` to produce new values, then reassign
5. A variable inherits nullability from its **first** value: a declaration may take `null`
   or a nullable value, and the variable is then nullable. A variable declared non-nullable
   refuses a later `null` (`Cannot assign null to variable 'x' of type int …`) and a later
   nullable value (`Nullability mismatch: …`)
6. **Soft validation**: a variable is considered declared if it appears on at least one execution path leading to the usage point

##### 7.3 Nested Constructs

Variables declared in nested constructs merge into the parent block scope:

- `for.steps` → variables visible after the for-loop
- `switch.case.steps` → variables visible after the switch
- `try.steps`, `catch.steps` → variables visible after try/catch
- `parallel.branches[*].steps` → variables visible after parallel

##### 7.4 Lambda Scope

Lambda expressions create a **child scope**. The parameter name is local to the lambda body and **shadows** any outer variable with the same name:

```
list.map(items, (item) => item.price * 2)
                 ^^^^
                 child scope: item = element type of items
                 outer scope variables accessible except if shadowed
```

---

##### A.1 Lexical Grammar

```
Identifier ::
    IdentifierStart IdentifierContinue?

IdentifierStart ::
    UnicodeLetterCategory
    "_"

IdentifierContinue ::
    IdentifierStart IdentifierContinue?
    DecimalDigit IdentifierContinue?

IntegerLiteral ::
    "0"
    NonZeroDigit DecimalDigits?

DoubleLiteral ::
    DecimalDigits "." DecimalDigits

DecimalDigits ::
    DecimalDigit
    DecimalDigits DecimalDigit

DecimalDigit :: one of
    "0" "1" "2" "3" "4" "5" "6" "7" "8" "9"

NonZeroDigit :: one of
    "1" "2" "3" "4" "5" "6" "7" "8" "9"

StringLiteral ::
    '"' DoubleStringCharacters? '"'

DoubleStringCharacters ::
    DoubleStringCharacter DoubleStringCharacters?

DoubleStringCharacter ::
    SourceCharacter but not '"' or '\'
    '\' EscapeSequence

EscapeSequence :: one of
    '"' '\' 'n' 't' 'r'

TemplateEscapeSequence ::
    'n'                  — line feed (control)
    't'                  — horizontal tab (control)
    'r'                  — carriage return (control)
    SourceCharacter      — any other character, taken literally

BooleanLiteral :: one of
    "true" "false"

NullLiteral ::
    "null"

ReservedWord :: one of
    "true" "false" "null" "and" "or" "not" "in"

Punctuator :: one of
    "." "," ":" "(" ")" "[" "]" "{" "}"
    "+" "-" "*" "/" "%"
    "==" "!=" "<" ">" "<=" ">="
    "=>"
    "`"
```

##### A.2 Expression Grammar

```
Expression :
    OrExpression

OrExpression :
    AndExpression
    OrExpression "or" AndExpression

AndExpression :
    NotExpression
    AndExpression "and" NotExpression

NotExpression :
    ComparisonExpression
    "not" NotExpression

ComparisonExpression :
    ContainmentExpression
    ComparisonExpression ComparisonOperator ContainmentExpression

ComparisonOperator : one of
    "==" "!=" "<" ">" "<=" ">="

ContainmentExpression :
    AdditiveExpression
    AdditiveExpression "in" AdditiveExpression

AdditiveExpression :
    MultiplicativeExpression
    AdditiveExpression "+" MultiplicativeExpression
    AdditiveExpression "-" MultiplicativeExpression

MultiplicativeExpression :
    UnaryExpression
    MultiplicativeExpression "*" UnaryExpression
    MultiplicativeExpression "/" UnaryExpression
    MultiplicativeExpression "%" UnaryExpression

UnaryExpression :
    PostfixExpression
    "-" UnaryExpression

PostfixExpression :
    PrimaryExpression
    PostfixExpression "." Identifier
    PostfixExpression "[" Expression "]"
    PostfixExpression "(" ArgumentList? ")"

ArgumentList :
    ArgumentItem
    ArgumentList "," ArgumentItem

ArgumentItem :
    Expression
    LambdaExpression

PrimaryExpression :
    Identifier
    IntegerLiteral
    DoubleLiteral
    StringLiteral
    BooleanLiteral
    NullLiteral
    ListLiteral
    ObjectLiteral
    TemplateLiteral
    "(" Expression ")"

ListLiteral :
    "[" "]"
    "[" ElementList "]"

ElementList :
    Expression
    ElementList "," Expression

ObjectLiteral :
    "{" "}"
    "{" PropertyList "}"

PropertyList :
    PropertyDefinition
    PropertyList "," PropertyDefinition

PropertyDefinition :
    StringLiteral ":" Expression

TemplateLiteral :
    "`" TemplateContent? "`"

TemplateContent :
    TemplateChunk
    TemplateContent TemplateChunk

TemplateChunk :
    TemplateTextSegment
    PathInterpolation

PathInterpolation :
    "%(" Path ")"

Path :
    Identifier PathTail?

PathTail :
    "." Identifier PathTail?
    "[" PathIndex "]" PathTail?

PathIndex :
    IntegerLiteral
    Identifier
    StringLiteral

LambdaExpression :
    "(" ParameterList ")" "=>" Expression

ParameterList :
    Identifier
    Identifier "," Identifier
```

---

#### Annex B — AST Node Types

The parser produces a tree of the following node types:

```
Expr =
    IntLiteral        { value: number }
    DoubleLiteral     { value: number }
    StringLiteral     { value: string }
    BoolLiteral       { value: boolean }
    NullLiteral       { }
    ListLiteral       { elements: Expr[] }
    ObjectLiteral        { entries: { key: string, value: Expr }[] }
    Identifier        { name: string }
    MemberExpr        { object: Expr, property: string }
    IndexExpr         { object: Expr, index: Expr }
    BinaryExpr        { op: BinaryOp, left: Expr, right: Expr }
    UnaryExpr         { op: UnaryOp, operand: Expr }
    CallExpr          { callee: string | NamespacedCall, args: (Expr | LambdaExpr)[] }
    LambdaExpr        { params: string[], body: Expr }
    TemplateLiteral   { parts: (StringLiteral | Identifier | MemberExpr | IndexExpr)[] }

BinaryOp = "+" | "-" | "*" | "/" | "%" | "==" | "!=" | "<" | ">" | "<=" | ">="
         | "and" | "or" | "in"

UnaryOp = "-" | "not"

NamespacedCall = { namespace: string, method: string }
```

---

##### C.1 Simple Arithmetic
```
${input.price * 2}
```
Parse:
```
BinaryExpr(*, MemberExpr(Identifier("input"), "price"), IntLiteral(2))
```

##### C.2 Function Call with Member Access
```
${text.upper(input.name)}
```
Parse:
```
CallExpr(
    NamespacedCall("text", "upper"),
    [MemberExpr(Identifier("input"), "name")]
)
```

##### C.3 Chained Access
```
${orders[0].items[i].price}
```
Parse:
```
MemberExpr(
    IndexExpr(
        MemberExpr(
            IndexExpr(Identifier("orders"), IntLiteral(0)),
            "items"
        ),
        Identifier("i")
    ),
    "price"
)
```

##### C.4 Comparison with Logical Operators
```
${input.age >= 18 and input.status == "active"}
```
Parse:
```
BinaryExpr(and,
    BinaryExpr(>=, MemberExpr(Identifier("input"), "age"), IntLiteral(18)),
    BinaryExpr(==, MemberExpr(Identifier("input"), "status"), StringLiteral("active"))
)
```

##### C.5 Object Literal
```
${{"amount": input.price, "currency": "USD"}}
```
Parse:
```
ObjectLiteral([
    { key: "amount", value: MemberExpr(Identifier("input"), "price") },
    { key: "currency", value: StringLiteral("USD") }
])
```

##### C.6 Template Literal
```
${`Order %(orderId) total: %(total)`}
```
Parse:
```
TemplateLiteral([
    StringLiteral("Order "),
    Identifier("orderId"),
    StringLiteral(" total: "),
    Identifier("total")
])
```

For a deep path:
```
${`User %(user.address.city) ordered %(orders[0].title)`}
```
Parse:
```
TemplateLiteral([
    StringLiteral("User "),
    MemberExpr(MemberExpr(Identifier("user"), "address"), "city"),
    StringLiteral(" ordered "),
    MemberExpr(IndexExpr(Identifier("orders"), IntLiteral(0)), "title")
])
```

Equivalent via concatenation (also valid, less ergonomic):
```
${"Order " + string(orderId) + " total: " + string(total)}
```

> If a part needs computation (e.g., `string(total + tax)`), pre-bind in scope via step-`assign` and reference the resulting scope variable as `%(myTotal)` — templates never contain embedded expressions.

##### C.7 Lambda with Higher-Order Function
```
${list.filter(items, (item) => item.active and item.price > 0)}
```
Parse:
```
CallExpr(
    NamespacedCall("list", "filter"),
    [
        Identifier("items"),
        LambdaExpr(
            ["item"],
            BinaryExpr(and,
                MemberExpr(Identifier("item"), "active"),
                BinaryExpr(>, MemberExpr(Identifier("item"), "price"), IntLiteral(0))
            )
        )
    ]
)
```

##### C.8 Containment Check
```
${"admin" in user.roles}
```
Parse:
```
BinaryExpr(in, StringLiteral("admin"), MemberExpr(Identifier("user"), "roles"))
```

##### C.9 Default with Null Coalescing
```
${default(input.nickname, input.name)}
```
Parse:
```
CallExpr("default", [
    MemberExpr(Identifier("input"), "nickname"),
    MemberExpr(Identifier("input"), "name")
])
```

##### C.10 Nested Function Calls
```
${list.len(text.split(input.tags, ","))}
```
Parse:
```
CallExpr(
    NamespacedCall("list", "len"),
    [CallExpr(
        NamespacedCall("text", "split"),
        [MemberExpr(Identifier("input"), "tags"), StringLiteral(",")]
    )]
)
```

##### C.11 Functional list update
```
${list.set(arr, j, arr[j + 1])}
```
— returns a new list with index `j` set to the value at `j + 1`; original list unchanged

##### C.12 Range-based For Loop
```
${range(0, len(items))}
```
— generates [0, 1, ..., len-1] for index-based iteration

##### C.13 Object Update via object.set
```
${object.set(user, "name", "John")}
```
— returns new object with the `name` key set; original unchanged
