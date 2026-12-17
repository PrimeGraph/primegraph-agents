---
name: knowledge-every-function-of-the-expression-languag-e90d2292
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every function of the expression language

### function int
A system function of the expression language: its call form and its result. What it does: an int as it is; a double truncated toward zero (`int(3.7)` is 3, a non-finite one raises NON_FINITE_NUMBER); a decimal truncated; `true` is 1 and `false` 0; text trimmed and read whole, and text that is not an integer (`""`, `"abc"`, `"1.5"`) answers 0.

#### Facts
A call the validator accepts: `${int(value)}` (where value: string), of type int.
The value argument (string | int | double | decimal | bool) comes from: `double(value: string | int | double | decimal | bool) → double`; `string(value: any) → string`; `bool(value: any) → bool`; `len(value: string | list | object | bytes) → int`; `type(value: any) → string`
Its result (int) goes on to: `double(value: string | int | double | decimal | bool) → double`; `range(start: int, end: int) → list<int>`; `wait(ms: int) → void`

#### Fields
`int(value: string | int | double | decimal | bool) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.int (int(s))
DSL:
```
${int(s)}
```
TypeScript:
```
runtime.parseIntStr(scope.s)
```
Runtime helpers: parseIntStr
Go:
```
runtime.ParseIntStr(scope.s)
```
Runtime helpers: parseIntStr
Python:
```
runtime.parse_int_str(scope.s)
```
Imports: runtime
Runtime helpers: parseIntStr
Kotlin:
```
Runtime.parseIntStr(scope.s)
```
Runtime helpers: parseIntStr
Swift:
```
Runtime.parseIntStr(scope.s)
```
Runtime helpers: parseIntStr
##### fn.int (int(i))
DSL:
```
${int(i)}
```
TypeScript:
```
scope.i
```
Go:
```
scope.i
```
Python:
```
scope.i
```
Kotlin:
```
scope.i
```
Swift:
```
scope.i
```
##### fn.int (int(d))
DSL:
```
${int(d)}
```
TypeScript:
```
runtime.intFromDouble(scope.d)
```
Runtime helpers: intFromDouble
Go:
```
x1 := runtime.IntFromDouble(scope.d)
x1
```
Runtime helpers: intFromDouble
Python:
```
runtime.int_from_double(scope.d)
```
Imports: runtime
Runtime helpers: intFromDouble
Kotlin:
```
Runtime.intFromDouble(scope.d)
```
Runtime helpers: intFromDouble
Swift:
```
(try Runtime.intFromDouble(scope.d))
```
Runtime helpers: intFromDouble
##### fn.int (int(decimal.parse(s)))
DSL:
```
${int(decimal.parse(s))}
```
TypeScript:
```
runtime.parseIntStr(runtime.decimalFromText(scope.s))
```
Runtime helpers: decimalFormat, decimalFromText, decimalScale, parseIntStr
Go:
```
x1 := runtime.DecimalFromText(scope.s)
runtime.ParseIntStr(x1)
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalPow10, parseIntStr
Python:
```
int(float(runtime.decimal_from_text(scope.s)))
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText
Kotlin:
```
java.math.BigDecimal(Runtime.decimalFromText(scope.s)).toLong()
```
Runtime helpers: decimalFromText, decimalParse
Swift:
```
NSDecimalNumber(decimal: min(max((Decimal(string: (try Runtime.decimalFromText(scope.s))) ?? 0), Decimal(Int64.min)), Decimal(Int64.max))).int64Value
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalScale
##### fn.int (int(flag))
DSL:
```
${int(flag)}
```
TypeScript:
```
(scope.flag ? 1 : 0)
```
Go:
```
runtime.BoolToInt(scope.flag)
```
Runtime helpers: boolToInt
Python:
```
int(scope.flag)
```
Kotlin:
```
(if (scope.flag) 1L else 0L)
```
Swift:
```
(scope.flag ? 1 : 0)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.2.action.entries.1:
```yaml
value: ${int(2.7)}
```

### function double
A system function of the expression language: its call form and its result. What it does: widens an int or a decimal; `true` is 1.0; text trimmed and read whole, text that is no number answers 0.0, text naming a non-finite value (`"nan"`, `"inf"`) raises NON_FINITE_NUMBER.

#### Facts
A call the validator accepts: `${double(value)}` (where value: string), of type double.
The value argument (string | int | double | decimal | bool) comes from: `int(value: string | int | double | decimal | bool) → int`; `string(value: any) → string`; `bool(value: any) → bool`; `len(value: string | list | object | bytes) → int`; `type(value: any) → string`
Its result (double) goes on to: `int(value: string | int | double | decimal | bool) → int`

#### Fields
`double(value: string | int | double | decimal | bool) → double`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.double (double(s))
DSL:
```
${double(s)}
```
TypeScript:
```
runtime.parseFloatStr(scope.s)
```
Runtime helpers: parseFloatStr
Go:
```
x1 := runtime.ParseFloatStr(scope.s)
x1
```
Runtime helpers: parseFloatStr
Python:
```
runtime.parse_float_str(scope.s)
```
Imports: runtime
Runtime helpers: parseFloatStr
Kotlin:
```
Runtime.parseFloatStr(scope.s)
```
Runtime helpers: parseFloatStr
Swift:
```
(try Runtime.parseFloatStr(scope.s))
```
Runtime helpers: parseFloatStr
##### fn.double (double(i))
DSL:
```
${double(i)}
```
TypeScript:
```
scope.i
```
Go:
```
float64(scope.i)
```
Python:
```
scope.i
```
Kotlin:
```
scope.i.toDouble()
```
Swift:
```
Double(scope.i)
```
##### fn.double (double(d))
DSL:
```
${double(d)}
```
TypeScript:
```
scope.d
```
Go:
```
scope.d
```
Python:
```
scope.d
```
Kotlin:
```
scope.d
```
Swift:
```
scope.d
```
##### fn.double (double(decimal.parse(s)))
DSL:
```
${double(decimal.parse(s))}
```
TypeScript:
```
runtime.parseFloatStr(runtime.decimalFromText(scope.s))
```
Runtime helpers: decimalFormat, decimalFromText, decimalScale, parseFloatStr
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.ParseFloatStr(x1)
x2
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalPow10, parseFloatStr
Python:
```
runtime.parse_float_str(runtime.decimal_from_text(scope.s))
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText, parseFloatStr
Kotlin:
```
Runtime.parseFloatStr(Runtime.decimalFromText(scope.s))
```
Runtime helpers: decimalFromText, decimalParse, parseFloatStr
Swift:
```
(try Runtime.parseFloatStr((try Runtime.decimalFromText(scope.s))))
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalScale, parseFloatStr
##### fn.double (double(flag))
DSL:
```
${double(flag)}
```
TypeScript:
```
(scope.flag ? 1 : 0)
```
Go:
```
runtime.BoolToFloat(scope.flag)
```
Runtime helpers: boolToFloat
Python:
```
float(scope.flag)
```
Kotlin:
```
(if (scope.flag) 1.0 else 0.0)
```
Swift:
```
(scope.flag ? 1.0 : 0.0)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.2.action.entries.0:
```yaml
value: ${double("2.7")}
```

### function string
A system function of the expression language: its call form and its result. What it does: the text of any value: a number in its shortest exact form, an instant on its format, a list or an object as JSON.

#### Facts
A call the validator accepts: `${string(value)}` (where value: string), of type string.
Its result (string) goes on to: `int(value: string | int | double | decimal | bool) → int`; `double(value: string | int | double | decimal | bool) → double`; `len(value: string | list | object | bytes) → int`

#### Fields
`string(value: any) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.string (string(i))
DSL:
```
${string(i)}
```
TypeScript:
```
String(scope.i)
```
Go:
```
fmt.Sprintf("%v", scope.i)
```
Imports: fmt
Python:
```
str(scope.i)
```
Kotlin:
```
scope.i.toString()
```
Swift:
```
"\(scope.i)"
```
##### fn.string (string(d))
DSL:
```
${string(d)}
```
TypeScript:
```
String(scope.d)
```
Go:
```
fmt.Sprintf("%v", scope.d)
```
Imports: fmt
Python:
```
runtime.number_text(scope.d)
```
Imports: runtime
Runtime helpers: numberText
Kotlin:
```
Runtime.numberText(scope.d)
```
Runtime helpers: numberText
Swift:
```
Runtime.numberText(scope.d)
```
Runtime helpers: numberText
##### fn.string (string(flag))
DSL:
```
${string(flag)}
```
TypeScript:
```
String(scope.flag)
```
Go:
```
fmt.Sprintf("%v", scope.flag)
```
Imports: fmt
Python:
```
("true" if scope.flag else "false")
```
Kotlin:
```
scope.flag.toString()
```
Swift:
```
"\(scope.flag)"
```

#### Rules the validators hold it to
- Refused with "The element list.append writes does not fit a list of int: got string (Type "string" is not assignable to "integer")": A write into a list that declares its element type is held to that type like any assignment; the reason in parentheses names the rule. A nullable value into non-null items: write `default(x, …)` with a fallback of the element type — `list.append(path, default(input.parent, ""))`. A format mismatch (`a plain string is not assignable to "format: uuid"`): do not convert a uuid to text — `string(id)` makes it plain text, so write the uuid itself (`{ "onboardingId": variant.onboardingId }`). A non-member into a list of an enumeration: write a declared member. For `list.concat`, the added list's element type is what has to fit.
- Refused with "Cannot assign list to list<string> (Type "any" is not assignable to "string" — the source declares nothing about what it holds; declare its element type or build the value with declared elements at '[]')": The value came from something opaque — an untyped decode, an untyped list. Declare the element type, or build the value out of typed parts.
- Refused with "Field 'age' expects int, got string (Type "string" is not assignable to "integer")": One field of an object literal has the wrong type. Convert the value in place with `int(v)`, `double(v)` or `string(v)` — `${{ "qty": int(request.query.qty) }}` — or build the value the field declares.
- Refused with "Cannot assign string to variable 'x' of type int (Type "string" is not assignable to "integer")": The variable's type was fixed at its first declaration and cannot change. Convert the value in place with `int(v)`, `double(v)` or `string(v)`, or declare a new variable for the new type. The same conversions fix a field of an object literal whose value arrived as text — `${{ "qty": int(request.query.qty) }}`.
- Refused with "Field 'amount': Type "string" is not assignable to "number"": A field of a transaction payload does not fit the body block's input field. Write the value in the type of that field.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.2.action.entries.2:
```yaml
value: ${string(1.7)}
```

### function bool
A system function of the expression language: its call form and its result. What it does: `0`, `0.0`, `""`, `null` and `false` are false; every other value is true.

#### Facts
A call the validator accepts: `${bool(value)}` (where value: string), of type bool.
Its result (bool) goes on to: `int(value: string | int | double | decimal | bool) → int`; `double(value: string | int | double | decimal | bool) → double`

#### Fields
`bool(value: any) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bool (bool(s))
DSL:
```
${bool(s)}
```
TypeScript:
```
Boolean(scope.s)
```
Go:
```
(scope.s != "")
```
Python:
```
bool(scope.s)
```
Kotlin:
```
(scope.s != "")
```
Swift:
```
(scope.s != "")
```
##### fn.bool (bool(i))
DSL:
```
${bool(i)}
```
TypeScript:
```
Boolean(scope.i)
```
Go:
```
(scope.i != 0)
```
Python:
```
bool(scope.i)
```
Kotlin:
```
(scope.i != 0L)
```
Swift:
```
(scope.i != 0)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.2.action.entries.3:
```yaml
value: ${bool(1)}
```

### function len
A system function of the expression language: its call form and its result. What it does: the code points of a string, the elements of a list, the keys of an object, the bytes.

#### Facts
A call the validator accepts: `${len(value)}` (where value: string), of type int.
The value argument (string | list | object | bytes) comes from: `string(value: any) → string`; `type(value: any) → string`
Its result (int) goes on to: `int(value: string | int | double | decimal | bool) → int`; `double(value: string | int | double | decimal | bool) → double`; `range(start: int, end: int) → list<int>`; `wait(ms: int) → void`

#### Fields
`len(value: string | list | object | bytes) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.len (len(s))
DSL:
```
${len(s)}
```
TypeScript:
```
[...scope.s].length
```
Go:
```
int64(utf8.RuneCountInString(scope.s))
```
Imports: unicode/utf8
Python:
```
len(scope.s)
```
Kotlin:
```
scope.s.length.toLong()
```
Swift:
```
Int64(scope.s.count)
```
##### fn.len (len(xs))
DSL:
```
${len(xs)}
```
TypeScript:
```
scope.xs.length
```
Go:
```
int64(len(scope.xs))
```
Python:
```
len(scope.xs)
```
Kotlin:
```
scope.xs.size.toLong()
```
Swift:
```
Int64(scope.xs.count)
```
##### fn.len (len(counts))
DSL:
```
${len(counts)}
```
TypeScript:
```
Object.keys(scope.counts).length
```
Go:
```
int64(len(scope.counts))
```
Python:
```
len(scope.counts)
```
Kotlin:
```
(scope.counts as Map<*, *>).size.toLong()
```
Swift:
```
Int64((scope.counts as! [String: Any]).count)
```
##### fn.len (len(raw))
DSL:
```
${len(raw)}
```
TypeScript:
```
scope.raw.byteLength
```
Go:
```
int64(len(scope.raw))
```
Python:
```
len(scope.raw)
```
Kotlin:
```
scope.raw.size.toLong()
```
Swift:
```
Int64(scope.raw.count)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.6:
```yaml
value: ${len(rawBytes)}
```

### function type
A system function of the expression language: its call form and its result. What it does: the run-time kind of a value as text: `null`, `list`, `bytes`, `file`, `string`, `bool`, `int`, `double` or `object`.

#### Facts
A call the validator accepts: `${type(value)}` (where value: string), of type string.
Its result (string) goes on to: `int(value: string | int | double | decimal | bool) → int`; `double(value: string | int | double | decimal | bool) → double`; `len(value: string | list | object | bytes) → int`

#### Fields
`type(value: any) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.type (type(s))
DSL:
```
${type(s)}
```
TypeScript:
```
runtime.typeOf(scope.s)
```
Runtime helpers: typeOf
Go:
```
primegraphcore.TypeOf(scope.s)
```
Python:
```
runtime.type_of(scope.s)
```
Imports: runtime
Runtime helpers: typeOf
Kotlin:
```
Runtime.typeOf(scope.s)
```
Runtime helpers: typeOf
Swift:
```
Runtime.typeOf(scope.s)
```
Runtime helpers: typeOf

#### Rules the validators hold it to
- Refused with "Invalid type ref "#/User". Expected "model.yaml#/TypeName"": An external type ref has the wrong shape. It is `<modelsVersionId>.yaml#/TypeName` — a bare `#/TypeName` addresses a block in this graph, not a model.
- Refused with "Type ref "m1.yaml#/User" references unknown model dependency "m1"": The version id before `.yaml` is not a declared models dependency of this graph. Add the dependency first, or point at one that is already declared.
- Refused with "Type "User" not found in model dependency "m1"": The dependency is declared but holds no schema by that name. Names are case-sensitive; read the dependency's nodes before pointing at them.
- Refused with "Type ref "m1.yaml#/User": model "User" not found in dependency "m1"": Reported at publish time, against the exact dependency VERSION being published. The model exists in a newer version of that package than the one you depend on.
- Refused with "Missing field "total"": The value is an object without a field the slot's type requires. Build the object with every required field of the target type, each from a variable of the scope or a literal.
- Refused with "One side admits null, the other does not": A value that may be null goes where null is not admitted (or the reverse for a declared type). Read a nullable value through `default(value, fallback)`, or declare the slot `nullable: true` when null is a legal value there.
- Refused with "One side declares its element type, the other declares none": One type states what it holds and the other states nothing (an untyped object or list). Declare the missing type, or build the value from typed reads so its type is known.
- Refused with "Type "string" is not assignable to "integer"": The value's type differs from the slot's. Convert it with the global functions (`int`, `double`, `string`, `bool`), or read a variable of the slot's type.
- Refused with "Undeclared keys are taken as any value on one side and taken with a declared value type on the other": The two objects disagree on `additionalProperties`: one takes any extra key, the other only keys of a declared value type. Match the openness of the target schema.
- Refused with "string (nullable) is not the same type as string — use default(value, fallback)": A nullable value goes into a non-null slot. Wrap the read in `default(value, fallback)` with a fallback of the slot's type.
- Refused with "the value is "int32" while the field declares "int64" — different numeric widths never assign to each other": Integer and number widths are distinct types. Convert with `int(...)` or `double(...)`, or read a variable whose format matches the field.

### function default
A system function of the expression language: its call form and its result. What it does: the value when it is present, else the fallback: the only way to read a nullable value. The value must be able to be null, and the fallback has its type.

#### Facts
A call the validator accepts: `${default(value, fallback)}` (where value: string, fallback: string), of type string.

#### Fields
`default(value: any, fallback: any) → the type of the first argument, never null`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.default (default(maybe, "none"))
DSL:
```
${default(maybe, "none")}
```
TypeScript:
```
(scope.maybe ?? "none")
```
Go:
```
runtime.CoalescePtr(scope.maybe, "none")
```
Runtime helpers: coalescePtr
Python:
```
(scope.maybe if scope.maybe is not None else "none")
```
Kotlin:
```
(scope.maybe ?: "none")
```
Swift:
```
(scope.maybe ?? "none")
```

#### Rules the validators hold it to
- Refused with "default(value, fallback) has nothing to drop: the value is 'string', which is required and not nullable, so it can never be null — read the value directly, or declare the slot it comes from as nullable if it really can be absent": `default()` exists only to remove nullability. Wrapping a value that is already guaranteed hides nothing. Read it directly — or, if it genuinely can be absent, fix the schema that declares it. `default()` is REQUIRED on a value the schema lets be absent and REJECTED on a value that is already guaranteed: check whether the value's own schema admits null and write the one form that matches.
- Refused with "Fallback of default(value, fallback) is not a value of 'int': Type "string" is not assignable to "integer" — the fallback stands in for the value, so it has to be one": The fallback must be assignable to the value's own type. `default(user.age, "none")` cannot stand in for an integer.

###### 4.3.1 `default(value, fallback)` — the only way to read a nullable value
The same, word for word, as under "Logic Expression Language — Formal Grammar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/zQnK9OCtGWgxzkCQ-MRLu.yaml at ApproveProjectSubscription.steps.4.action.entries.2:
```yaml
value: ${default(parts[1], "")}
```

### function range
A system function of the expression language: its call form and its result. What it does: the integers from `start` included to `end` excluded: `range(0, 3)` is `[0, 1, 2]`; empty when `end <= start`.

#### Facts
A call the validator accepts: `${range(start, end)}` (where start: int, end: int), of type list<int>.
The start argument (int) comes from: `int(value: string | int | double | decimal | bool) → int`; `len(value: string | list | object | bytes) → int`
The end argument (int) comes from: `int(value: string | int | double | decimal | bool) → int`; `len(value: string | list | object | bytes) → int`

#### Fields
`range(start: int, end: int) → list<int>`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.range (range(i, j))
DSL:
```
${range(i, j)}
```
TypeScript:
```
runtime.rangeInt(scope.i, scope.j)
```
Runtime helpers: rangeInt
Go:
```
runtime.RangeInt(scope.i, scope.j)
```
Runtime helpers: rangeInt
Python:
```
list(range(scope.i, scope.j))
```
Kotlin:
```
(scope.i until scope.j).toList()
```
Swift:
```
Array(Int64(scope.i)..<Int64(scope.j))
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/frontend/barista-console/YyFtsHw-bcH7qA7k0y7H1.yaml at PollOpenTickets.steps.5.action.for:
```yaml
in: ${range(0, 2)}
```

### function wait
A system function of the expression language: its call form and its result. What it does: pauses the block for `ms` milliseconds; it answers nothing, so it is a call step, never a value.

#### Facts
A call the validator accepts: `${wait(ms)}` (where ms: int), of type void.
The ms argument (int) comes from: `int(value: string | int | double | decimal | bool) → int`; `len(value: string | list | object | bytes) → int`

#### Fields
`wait(ms: int) → void`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.wait (wait(i))
DSL:
```
${wait(i)}
```
TypeScript:
```
(await runtime.wait(scope.i))
```
Runtime helpers: wait
Go:
```
runtime.Wait(scope.i)
```
Runtime helpers: wait
Python:
```
(await runtime.wait(scope.i))
```
Imports: runtime
Runtime helpers: wait
Kotlin:
```
Runtime.waitMs(scope.i)
```
Runtime helpers: wait
Swift:
```
(await Runtime.wait(scope.i))
```
Runtime helpers: wait

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/vVXD9xYfxbADd9zZU5ST3.yaml at PlanItunesLookup.program:
```yaml
source: |-
  import {
    ItunesProperties,
    ItunesLookupOptions,
    lookupItunes
  } from 'node-itunes-search';
  import { ItunesEntitySoftware } from 'node-itunes-search/build/media/entity';
  import { ItunesLookupType } from 'node-itunes-search/build/lookup/lookup-options';

  type TrackMarkets = Record<number, string[]>;

  interface Input {
    tracks: { [key: string]: any; };
  }

  interface MarketLookup {
    market: string;
    url: string;
  }

  interface Output {
    globalResults: Array<{ [key: string]: any; }>;
    markets: Array<{ [key: string]: any; }>;
  }

  function arrayDiff(a: number[], b: number[]): number[] {
    return a.filter((x) => !b.includes(x)).concat(b.filter((x) => !a.includes(x)));
  }

  function wait(ms: number): Promise<void> {
    return new Promise((res) => {
      setTimeout(res, ms);
    });
  }

# ... the rest of this piece is cut
```

### function math.abs
A system function of the expression language: its call form and its result. What it does: the magnitude; an int stays an int, a double a double.

#### Facts
A call the validator accepts: `${math.abs(value)}` (where value: int), of type int.

#### Fields
`math.abs(value: numeric) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.abs (math.abs(i))
DSL:
```
${math.abs(i)}
```
TypeScript:
```
Math.abs(scope.i)
```
Go:
```
runtime.AbsInt64(scope.i)
```
Runtime helpers: absInt64
Python:
```
abs(scope.i)
```
Kotlin:
```
kotlin.math.abs(scope.i)
```
Swift:
```
abs(scope.i)
```
##### fn.math.abs (math.abs(d))
DSL:
```
${math.abs(d)}
```
TypeScript:
```
Math.abs(scope.d)
```
Go:
```
math.Abs(scope.d)
```
Imports: math
Python:
```
abs(scope.d)
```
Kotlin:
```
kotlin.math.abs(scope.d)
```
Swift:
```
abs(scope.d)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.0:
```yaml
value: ${math.abs(myInt)}
```

### function math.min
A system function of the expression language: its call form and its result. What it does: the smaller of two numbers of the type of the first.

#### Facts
A call the validator accepts: `${math.min(a, b)}` (where a: int, b: int), of type int.

#### Fields
`math.min(a: numeric, b: numeric) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.min (math.min(i, j))
DSL:
```
${math.min(i, j)}
```
TypeScript:
```
Math.min(scope.i, scope.j)
```
Go:
```
min(scope.i, scope.j)
```
Python:
```
min(scope.i, scope.j)
```
Kotlin:
```
minOf(scope.i, scope.j)
```
Swift:
```
min(scope.i, scope.j)
```
##### fn.math.min (math.min(d, i))
DSL:
```
${math.min(d, i)}
```
TypeScript:
```
Math.min(scope.d, scope.i)
```
Go:
```
math.Min(scope.d, float64(scope.i))
```
Imports: math
Python:
```
min(scope.d, scope.i)
```
Kotlin:
```
minOf(scope.d, scope.i)
```
Swift:
```
min(scope.d, scope.i)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.1:
```yaml
value: ${math.min(myInt, 100)}
```

### function math.max
A system function of the expression language: its call form and its result. What it does: the larger of two numbers of the type of the first.

#### Facts
A call the validator accepts: `${math.max(a, b)}` (where a: int, b: int), of type int.

#### Fields
`math.max(a: numeric, b: numeric) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.max (math.max(i, j))
DSL:
```
${math.max(i, j)}
```
TypeScript:
```
Math.max(scope.i, scope.j)
```
Go:
```
max(scope.i, scope.j)
```
Python:
```
max(scope.i, scope.j)
```
Kotlin:
```
maxOf(scope.i, scope.j)
```
Swift:
```
max(scope.i, scope.j)
```
##### fn.math.max (math.max(d, i))
DSL:
```
${math.max(d, i)}
```
TypeScript:
```
Math.max(scope.d, scope.i)
```
Go:
```
math.Max(scope.d, float64(scope.i))
```
Imports: math
Python:
```
max(scope.d, scope.i)
```
Kotlin:
```
maxOf(scope.d, scope.i)
```
Swift:
```
max(scope.d, scope.i)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.2:
```yaml
value: ${math.max(myInt, 100)}
```

### function math.floor
A system function of the expression language: its call form and its result. What it does: the greatest int not above the double; a non-finite input raises NON_FINITE_NUMBER.

#### Facts
A call the validator accepts: `${math.floor(value)}` (where value: double), of type int.
The value argument (double) comes from: `math.pow(base: numeric, exponent: numeric) → double`; `math.random() → double`; `math.sqrt(value: double) → double`; `math.log(value: double) → double`
Its result (int) goes on to: `math.random_int(min: int, max: int) → int`

#### Fields
`math.floor(value: double) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.floor (math.floor(d))
DSL:
```
${math.floor(d)}
```
TypeScript:
```
runtime.mathFloor(scope.d)
```
Runtime helpers: mathFloor
Go:
```
x1 := runtime.MathFloor(scope.d)
x1
```
Runtime helpers: mathFloor
Python:
```
runtime.math_floor(scope.d)
```
Imports: runtime
Runtime helpers: mathFloor
Kotlin:
```
Runtime.mathFloor(scope.d)
```
Runtime helpers: mathFloor
Swift:
```
(try Runtime.mathFloor(scope.d))
```
Runtime helpers: mathFloor

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.3:
```yaml
value: ${math.floor(myDouble)}
```

### function math.ceil
A system function of the expression language: its call form and its result. What it does: the least int not below the double; a non-finite input raises NON_FINITE_NUMBER.

#### Facts
A call the validator accepts: `${math.ceil(value)}` (where value: double), of type int.
The value argument (double) comes from: `math.pow(base: numeric, exponent: numeric) → double`; `math.random() → double`; `math.sqrt(value: double) → double`; `math.log(value: double) → double`
Its result (int) goes on to: `math.random_int(min: int, max: int) → int`

#### Fields
`math.ceil(value: double) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.ceil (math.ceil(d))
DSL:
```
${math.ceil(d)}
```
TypeScript:
```
runtime.mathCeil(scope.d)
```
Runtime helpers: mathCeil
Go:
```
x1 := runtime.MathCeil(scope.d)
x1
```
Runtime helpers: mathCeil
Python:
```
runtime.math_ceil(scope.d)
```
Imports: runtime
Runtime helpers: mathCeil
Kotlin:
```
Runtime.mathCeil(scope.d)
```
Runtime helpers: mathCeil
Swift:
```
(try Runtime.mathCeil(scope.d))
```
Runtime helpers: mathCeil

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.4:
```yaml
value: ${math.ceil(myDouble)}
```

### function math.round
A system function of the expression language: its call form and its result. What it does: the nearest int, halves away from zero (`0.5` is 1, `-0.5` is -1, `1.5` is 2); a non-finite input raises NON_FINITE_NUMBER. To keep decimals use `decimal.round`.

#### Facts
A call the validator accepts: `${math.round(value)}` (where value: double), of type int.
The value argument (double) comes from: `math.pow(base: numeric, exponent: numeric) → double`; `math.random() → double`; `math.sqrt(value: double) → double`; `math.log(value: double) → double`
Its result (int) goes on to: `math.random_int(min: int, max: int) → int`

#### Fields
`math.round(value: double) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.round (math.round(d))
DSL:
```
${math.round(d)}
```
TypeScript:
```
runtime.mathRound(scope.d)
```
Runtime helpers: mathRound
Go:
```
x1 := runtime.MathRound(scope.d)
x1
```
Runtime helpers: mathRound
Python:
```
runtime.math_round(scope.d)
```
Imports: runtime
Runtime helpers: mathRound
Kotlin:
```
Runtime.mathRound(scope.d)
```
Runtime helpers: mathRound
Swift:
```
(try Runtime.mathRound(scope.d))
```
Runtime helpers: mathRound

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.5:
```yaml
value: ${math.round(myDouble)}
```

### function math.pow
A system function of the expression language: its call form and its result. What it does: base to the exponent as a double, `pow(0, 0)` is 1.0; no finite result (`pow(10, 400)`, `pow(0, -1)`, `pow(-1, 0.5)`) raises NON_FINITE_NUMBER.

#### Facts
A call the validator accepts: `${math.pow(base, exponent)}` (where base: int, exponent: int), of type double.
Its result (double) goes on to: `math.floor(value: double) → int`; `math.ceil(value: double) → int`; `math.round(value: double) → int`; `math.sqrt(value: double) → double`; `math.log(value: double) → double`

#### Fields
`math.pow(base: numeric, exponent: numeric) → double`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.pow (math.pow(i, j))
DSL:
```
${math.pow(i, j)}
```
TypeScript:
```
runtime.mathPow(scope.i, scope.j)
```
Runtime helpers: mathPow
Go:
```
x1 := runtime.MathPow(float64(scope.i), float64(scope.j))
x1
```
Runtime helpers: mathPow
Python:
```
runtime.math_pow(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: mathPow
Kotlin:
```
Runtime.mathPow((scope.i).toDouble(), (scope.j).toDouble())
```
Runtime helpers: mathPow
Swift:
```
(try Runtime.mathPow(Double(scope.i), Double(scope.j)))
```
Runtime helpers: mathPow
##### fn.math.pow (math.pow(d, i))
DSL:
```
${math.pow(d, i)}
```
TypeScript:
```
runtime.mathPow(scope.d, scope.i)
```
Runtime helpers: mathPow
Go:
```
x1 := runtime.MathPow(scope.d, float64(scope.i))
x1
```
Runtime helpers: mathPow
Python:
```
runtime.math_pow(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: mathPow
Kotlin:
```
Runtime.mathPow((scope.d).toDouble(), (scope.i).toDouble())
```
Runtime helpers: mathPow
Swift:
```
(try Runtime.mathPow(scope.d, Double(scope.i)))
```
Runtime helpers: mathPow

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.6:
```yaml
value: ${math.pow(2, 10)}
```

### function math.random
A system function of the expression language: its call form and its result. What it does: a random double in [0, 1).

#### Facts
A call the validator accepts: `${math.random()}`, of type double.
Its result (double) goes on to: `math.floor(value: double) → int`; `math.ceil(value: double) → int`; `math.round(value: double) → int`; `math.sqrt(value: double) → double`; `math.log(value: double) → double`

#### Fields
`math.random() → double`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.random (math.random())
DSL:
```
${math.random()}
```
TypeScript:
```
Math.random()
```
Go:
```
rand.Float64()
```
Imports: math/rand
Python:
```
random.random()
```
Imports: random
Kotlin:
```
kotlin.random.Random.Default.nextDouble()
```
Swift:
```
Double.random(in: 0..<1)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.9:
```yaml
value: ${math.random()}
```

### function math.random_int
A system function of the expression language: its call form and its result. What it does: a random int in [min, max], both ends included; needs `min <= max`.

#### Facts
A call the validator accepts: `${math.random_int(min, max)}` (where min: int, max: int), of type int.
The min argument (int) comes from: `math.floor(value: double) → int`; `math.ceil(value: double) → int`; `math.round(value: double) → int`
The max argument (int) comes from: `math.floor(value: double) → int`; `math.ceil(value: double) → int`; `math.round(value: double) → int`

#### Fields
`math.random_int(min: int, max: int) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.random_int (math.random_int(i, j))
DSL:
```
${math.random_int(i, j)}
```
TypeScript:
```
(Math.floor(Math.random() * ((scope.j) - (scope.i) + 1)) + (scope.i))
```
Go:
```
(int64(rand.Intn(int(scope.j-scope.i+1))) + scope.i)
```
Imports: math/rand
Python:
```
random.randint(scope.i, scope.j)
```
Imports: random
Kotlin:
```
kotlin.random.Random.Default.nextLong(scope.i, (scope.j + 1))
```
Swift:
```
Int64.random(in: scope.i...scope.j)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/onboarding-service/4Pk-2mIZH8N-tXJup0Yrg.yaml at DetectAbTestVariant.steps.1.action.entries.0:
```yaml
value: ${math.random_int(0, 99)}
```

### function math.sqrt
A system function of the expression language: its call form and its result. What it does: the square root; a negative input raises NON_FINITE_NUMBER.

#### Facts
A call the validator accepts: `${math.sqrt(value)}` (where value: double), of type double.
The value argument (double) comes from: `math.pow(base: numeric, exponent: numeric) → double`; `math.random() → double`; `math.log(value: double) → double`
Its result (double) goes on to: `math.floor(value: double) → int`; `math.ceil(value: double) → int`; `math.round(value: double) → int`; `math.log(value: double) → double`

#### Fields
`math.sqrt(value: double) → double`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.sqrt (math.sqrt(d))
DSL:
```
${math.sqrt(d)}
```
TypeScript:
```
runtime.mathSqrt(scope.d)
```
Runtime helpers: mathSqrt
Go:
```
x1 := runtime.MathSqrt(scope.d)
x1
```
Runtime helpers: mathSqrt
Python:
```
runtime.math_sqrt(scope.d)
```
Imports: runtime
Runtime helpers: mathSqrt
Kotlin:
```
Runtime.mathSqrt(scope.d)
```
Runtime helpers: mathSqrt
Swift:
```
(try Runtime.mathSqrt(scope.d))
```
Runtime helpers: mathSqrt

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.7:
```yaml
value: ${math.sqrt(myDouble)}
```

### function math.log
A system function of the expression language: its call form and its result. What it does: the natural logarithm (base e); zero or a negative input raises NON_FINITE_NUMBER.

#### Facts
A call the validator accepts: `${math.log(value)}` (where value: double), of type double.
The value argument (double) comes from: `math.pow(base: numeric, exponent: numeric) → double`; `math.random() → double`; `math.sqrt(value: double) → double`
Its result (double) goes on to: `math.floor(value: double) → int`; `math.ceil(value: double) → int`; `math.round(value: double) → int`; `math.sqrt(value: double) → double`

#### Fields
`math.log(value: double) → double`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.math.log (math.log(d))
DSL:
```
${math.log(d)}
```
TypeScript:
```
runtime.mathLog(scope.d)
```
Runtime helpers: mathLog
Go:
```
x1 := runtime.MathLog(scope.d)
x1
```
Runtime helpers: mathLog
Python:
```
runtime.math_log(scope.d)
```
Imports: runtime
Runtime helpers: mathLog
Kotlin:
```
Runtime.mathLog(scope.d)
```
Runtime helpers: mathLog
Swift:
```
(try Runtime.mathLog(scope.d))
```
Runtime helpers: mathLog

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.7.action.entries.8:
```yaml
value: ${math.log(myDouble)}
```

### function decimal.add
A system function of the expression language: its call form and its result. What it does: the exact sum, no binary rounding: `decimal.add(0.1, 0.2)` is exactly 0.3.

#### Facts
A call the validator accepts: `${decimal.add(a, b)}` (where a: int, b: int), of type decimal.
The a argument (int | double | decimal) comes from: `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
The b argument (int | double | decimal) comes from: `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
Its result (decimal) goes on to: `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.round(value: int | double | decimal, scale: int) → decimal`

#### Fields
`decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.add (decimal.add(i, j))
DSL:
```
${decimal.add(i, j)}
```
TypeScript:
```
runtime.decimalAdd(String(scope.i), String(scope.j))
```
Runtime helpers: decimalAdd, decimalFormat, decimalScale
Go:
```
x1 := runtime.DecimalAdd(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAdd, decimalAlign, decimalFormat, decimalParse, decimalPow10
Python:
```
runtime.decimal_add(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd
Kotlin:
```
Runtime.decimalAdd((scope.i).toString(), (scope.j).toString())
```
Runtime helpers: decimalAdd, decimalParse
Swift:
```
(try Runtime.decimalAdd(String(describing: scope.i), String(describing: scope.j)))
```
Runtime helpers: decimalAdd, decimalFormat, decimalParse, decimalScale
##### fn.decimal.add (decimal.add(d, i))
DSL:
```
${decimal.add(d, i)}
```
TypeScript:
```
runtime.decimalAdd(String(scope.d), String(scope.i))
```
Runtime helpers: decimalAdd, decimalFormat, decimalScale
Go:
```
x1 := runtime.DecimalAdd(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAdd, decimalAlign, decimalFormat, decimalParse, decimalPow10
Python:
```
runtime.decimal_add(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd
Kotlin:
```
Runtime.decimalAdd((scope.d).toString(), (scope.i).toString())
```
Runtime helpers: decimalAdd, decimalParse
Swift:
```
(try Runtime.decimalAdd(String(describing: scope.d), String(describing: scope.i)))
```
Runtime helpers: decimalAdd, decimalFormat, decimalParse, decimalScale
##### fn.decimal.add (decimal.add(decimal.parse(s), i))
DSL:
```
${decimal.add(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalAdd(runtime.decimalFromText(scope.s), String(scope.i))
```
Runtime helpers: decimalAdd, decimalFormat, decimalFromText, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalAdd(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAdd, decimalAlign, decimalFormat, decimalFromText, decimalParse, decimalPow10
Python:
```
runtime.decimal_add(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText
Kotlin:
```
Runtime.decimalAdd(Runtime.decimalFromText(scope.s), (scope.i).toString())
```
Runtime helpers: decimalAdd, decimalFromText, decimalParse
Swift:
```
(try Runtime.decimalAdd((try Runtime.decimalFromText(scope.s)), String(describing: scope.i)))
```
Runtime helpers: decimalAdd, decimalFormat, decimalFromText, decimalParse, decimalScale

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.8.action.entries.0:
```yaml
value: ${decimal.add(myDouble, 0.1)}
```

### function decimal.sub
A system function of the expression language: its call form and its result. What it does: the exact difference.

#### Facts
A call the validator accepts: `${decimal.sub(a, b)}` (where a: int, b: int), of type decimal.
The a argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
The b argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
Its result (decimal) goes on to: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.round(value: int | double | decimal, scale: int) → decimal`

#### Fields
`decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.sub (decimal.sub(i, j))
DSL:
```
${decimal.sub(i, j)}
```
TypeScript:
```
runtime.decimalSub(String(scope.i), String(scope.j))
```
Runtime helpers: decimalFormat, decimalScale, decimalSub
Go:
```
x1 := runtime.DecimalSub(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalFormat, decimalParse, decimalPow10, decimalSub
Python:
```
runtime.decimal_sub(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalSub
Kotlin:
```
Runtime.decimalSub((scope.i).toString(), (scope.j).toString())
```
Runtime helpers: decimalParse, decimalSub
Swift:
```
(try Runtime.decimalSub(String(describing: scope.i), String(describing: scope.j)))
```
Runtime helpers: decimalFormat, decimalParse, decimalScale, decimalSub
##### fn.decimal.sub (decimal.sub(d, i))
DSL:
```
${decimal.sub(d, i)}
```
TypeScript:
```
runtime.decimalSub(String(scope.d), String(scope.i))
```
Runtime helpers: decimalFormat, decimalScale, decimalSub
Go:
```
x1 := runtime.DecimalSub(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalFormat, decimalParse, decimalPow10, decimalSub
Python:
```
runtime.decimal_sub(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalSub
Kotlin:
```
Runtime.decimalSub((scope.d).toString(), (scope.i).toString())
```
Runtime helpers: decimalParse, decimalSub
Swift:
```
(try Runtime.decimalSub(String(describing: scope.d), String(describing: scope.i)))
```
Runtime helpers: decimalFormat, decimalParse, decimalScale, decimalSub
##### fn.decimal.sub (decimal.sub(decimal.parse(s), i))
DSL:
```
${decimal.sub(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalSub(runtime.decimalFromText(scope.s), String(scope.i))
```
Runtime helpers: decimalFormat, decimalFromText, decimalScale, decimalSub
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalSub(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalFormat, decimalFromText, decimalParse, decimalPow10, decimalSub
Python:
```
runtime.decimal_sub(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText, decimalSub
Kotlin:
```
Runtime.decimalSub(Runtime.decimalFromText(scope.s), (scope.i).toString())
```
Runtime helpers: decimalFromText, decimalParse, decimalSub
Swift:
```
(try Runtime.decimalSub((try Runtime.decimalFromText(scope.s)), String(describing: scope.i)))
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalScale, decimalSub

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/backend/store-ops/DVRymEzh5ygTe-DSZfPLC.yaml at AuditClosingCounts.steps.1.action.steps.0.action.steps.0.action.entries.0:
```yaml
value: ${decimal.add(totalGap, decimal.sub(countedTill.expected, countedTill.declared))}
```

### function decimal.mul
A system function of the expression language: its call form and its result. What it does: the exact product.

#### Facts
A call the validator accepts: `${decimal.mul(a, b)}` (where a: int, b: int), of type decimal.
The a argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
The b argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
Its result (decimal) goes on to: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.round(value: int | double | decimal, scale: int) → decimal`

#### Fields
`decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.mul (decimal.mul(i, j))
DSL:
```
${decimal.mul(i, j)}
```
TypeScript:
```
runtime.decimalMul(String(scope.i), String(scope.j))
```
Runtime helpers: decimalFormat, decimalMul, decimalScale
Go:
```
x1 := runtime.DecimalMul(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalFormat, decimalMul, decimalParse, decimalPow10
Python:
```
runtime.decimal_mul(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalMul
Kotlin:
```
Runtime.decimalMul((scope.i).toString(), (scope.j).toString())
```
Runtime helpers: decimalMul, decimalParse
Swift:
```
(try Runtime.decimalMul(String(describing: scope.i), String(describing: scope.j)))
```
Runtime helpers: decimalFormat, decimalMul, decimalParse, decimalScale
##### fn.decimal.mul (decimal.mul(d, i))
DSL:
```
${decimal.mul(d, i)}
```
TypeScript:
```
runtime.decimalMul(String(scope.d), String(scope.i))
```
Runtime helpers: decimalFormat, decimalMul, decimalScale
Go:
```
x1 := runtime.DecimalMul(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalFormat, decimalMul, decimalParse, decimalPow10
Python:
```
runtime.decimal_mul(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalMul
Kotlin:
```
Runtime.decimalMul((scope.d).toString(), (scope.i).toString())
```
Runtime helpers: decimalMul, decimalParse
Swift:
```
(try Runtime.decimalMul(String(describing: scope.d), String(describing: scope.i)))
```
Runtime helpers: decimalFormat, decimalMul, decimalParse, decimalScale
##### fn.decimal.mul (decimal.mul(decimal.parse(s), i))
DSL:
```
${decimal.mul(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalMul(runtime.decimalFromText(scope.s), String(scope.i))
```
Runtime helpers: decimalFormat, decimalFromText, decimalMul, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalMul(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalFormat, decimalFromText, decimalMul, decimalParse, decimalPow10
Python:
```
runtime.decimal_mul(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText, decimalMul
Kotlin:
```
Runtime.decimalMul(Runtime.decimalFromText(scope.s), (scope.i).toString())
```
Runtime helpers: decimalFromText, decimalMul, decimalParse
Swift:
```
(try Runtime.decimalMul((try Runtime.decimalFromText(scope.s)), String(describing: scope.i)))
```
Runtime helpers: decimalFormat, decimalFromText, decimalMul, decimalParse, decimalScale

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.8.action.entries.1:
```yaml
value: ${decimal.mul(myDouble, 3)}
```

### function decimal.div
A system function of the expression language: its call form and its result. What it does: the quotient at 20 fractional digits, rounded half away from zero; a zero divisor raises DIVIDE_BY_ZERO.

#### Facts
A call the validator accepts: `${decimal.div(a, b)}` (where a: int, b: int), of type decimal.
The a argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
The b argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
Its result (decimal) goes on to: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.round(value: int | double | decimal, scale: int) → decimal`

#### Fields
`decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.div (decimal.div(i, j))
DSL:
```
${decimal.div(i, j)}
```
TypeScript:
```
runtime.decimalDiv(String(scope.i), String(scope.j))
```
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalScale
Go:
```
x1 := runtime.DecimalDiv(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalParse, decimalPow10
Python:
```
runtime.decimal_div(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalDiv
Kotlin:
```
Runtime.decimalDiv((scope.i).toString(), (scope.j).toString())
```
Runtime helpers: decimalDiv, decimalParse
Swift:
```
(try Runtime.decimalDiv(String(describing: scope.i), String(describing: scope.j)))
```
Runtime helpers: decimalDiv, decimalFormat, decimalParse
##### fn.decimal.div (decimal.div(d, i))
DSL:
```
${decimal.div(d, i)}
```
TypeScript:
```
runtime.decimalDiv(String(scope.d), String(scope.i))
```
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalScale
Go:
```
x1 := runtime.DecimalDiv(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalParse, decimalPow10
Python:
```
runtime.decimal_div(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalDiv
Kotlin:
```
Runtime.decimalDiv((scope.d).toString(), (scope.i).toString())
```
Runtime helpers: decimalDiv, decimalParse
Swift:
```
(try Runtime.decimalDiv(String(describing: scope.d), String(describing: scope.i)))
```
Runtime helpers: decimalDiv, decimalFormat, decimalParse
##### fn.decimal.div (decimal.div(decimal.parse(s), i))
DSL:
```
${decimal.div(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalDiv(runtime.decimalFromText(scope.s), String(scope.i))
```
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalFromText, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalDiv(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalFromText, decimalParse, decimalPow10
Python:
```
runtime.decimal_div(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalDiv, decimalFromText
Kotlin:
```
Runtime.decimalDiv(Runtime.decimalFromText(scope.s), (scope.i).toString())
```
Runtime helpers: decimalDiv, decimalFromText, decimalParse
Swift:
```
(try Runtime.decimalDiv((try Runtime.decimalFromText(scope.s)), String(describing: scope.i)))
```
Runtime helpers: decimalDiv, decimalFormat, decimalFromText, decimalParse, decimalScale

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/backend/reporting/62ibcTXReSWG6eK1cHM-Q.yaml at ScoreStoreRanking.steps.2.action.steps.1.action.entries.0:
```yaml
value: ${decimal.round(decimal.div(rankedEntry.takings, rankedEntry.staffHours), 2)}
```

### function decimal.eq
A system function of the expression language: its call form and its result. What it does: whether two numbers are equal as exact decimals (`1.0` equals `1`).

#### Facts
A call the validator accepts: `${decimal.eq(a, b)}` (where a: int, b: int), of type bool.
The a argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
The b argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`

#### Fields
`decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.eq (decimal.eq(i, j))
DSL:
```
${decimal.eq(i, j)}
```
TypeScript:
```
runtime.decimalEq(String(scope.i), String(scope.j))
```
Runtime helpers: decimalEq, decimalScale
Go:
```
x1 := runtime.DecimalEq(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalEq, decimalParse, decimalPow10
Python:
```
runtime.decimal_eq(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalEq
Kotlin:
```
Runtime.decimalEq((scope.i).toString(), (scope.j).toString())
```
Runtime helpers: decimalEq, decimalParse
Swift:
```
(try Runtime.decimalEq(String(describing: scope.i), String(describing: scope.j)))
```
Runtime helpers: decimalEq, decimalParse
##### fn.decimal.eq (decimal.eq(d, i))
DSL:
```
${decimal.eq(d, i)}
```
TypeScript:
```
runtime.decimalEq(String(scope.d), String(scope.i))
```
Runtime helpers: decimalEq, decimalScale
Go:
```
x1 := runtime.DecimalEq(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalEq, decimalParse, decimalPow10
Python:
```
runtime.decimal_eq(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalEq
Kotlin:
```
Runtime.decimalEq((scope.d).toString(), (scope.i).toString())
```
Runtime helpers: decimalEq, decimalParse
Swift:
```
(try Runtime.decimalEq(String(describing: scope.d), String(describing: scope.i)))
```
Runtime helpers: decimalEq, decimalParse
##### fn.decimal.eq (decimal.eq(decimal.parse(s), i))
DSL:
```
${decimal.eq(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalEq(runtime.decimalFromText(scope.s), String(scope.i))
```
Runtime helpers: decimalEq, decimalFormat, decimalFromText, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalEq(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalEq, decimalFormat, decimalFromText, decimalParse, decimalPow10
Python:
```
runtime.decimal_eq(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalEq, decimalFromText
Kotlin:
```
Runtime.decimalEq(Runtime.decimalFromText(scope.s), (scope.i).toString())
```
Runtime helpers: decimalEq, decimalFromText, decimalParse
Swift:
```
(try Runtime.decimalEq((try Runtime.decimalFromText(scope.s)), String(describing: scope.i)))
```
Runtime helpers: decimalEq, decimalFormat, decimalFromText, decimalParse, decimalScale

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.8.action.entries.3:
```yaml
value: ${decimal.eq(myDouble, 4.1)}
```

### function decimal.gt
A system function of the expression language: its call form and its result. What it does: whether the first is greater, compared exactly.

#### Facts
A call the validator accepts: `${decimal.gt(a, b)}` (where a: int, b: int), of type bool.
The a argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
The b argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`

#### Fields
`decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.gt (decimal.gt(i, j))
DSL:
```
${decimal.gt(i, j)}
```
TypeScript:
```
runtime.decimalGt(String(scope.i), String(scope.j))
```
Runtime helpers: decimalGt, decimalScale
Go:
```
x1 := runtime.DecimalGt(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGt, decimalParse, decimalPow10
Python:
```
runtime.decimal_gt(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalGt
Kotlin:
```
Runtime.decimalGt((scope.i).toString(), (scope.j).toString())
```
Runtime helpers: decimalGt, decimalParse
Swift:
```
(try Runtime.decimalGt(String(describing: scope.i), String(describing: scope.j)))
```
Runtime helpers: decimalGt, decimalParse
##### fn.decimal.gt (decimal.gt(d, i))
DSL:
```
${decimal.gt(d, i)}
```
TypeScript:
```
runtime.decimalGt(String(scope.d), String(scope.i))
```
Runtime helpers: decimalGt, decimalScale
Go:
```
x1 := runtime.DecimalGt(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGt, decimalParse, decimalPow10
Python:
```
runtime.decimal_gt(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalGt
Kotlin:
```
Runtime.decimalGt((scope.d).toString(), (scope.i).toString())
```
Runtime helpers: decimalGt, decimalParse
Swift:
```
(try Runtime.decimalGt(String(describing: scope.d), String(describing: scope.i)))
```
Runtime helpers: decimalGt, decimalParse
##### fn.decimal.gt (decimal.gt(decimal.parse(s), i))
DSL:
```
${decimal.gt(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalGt(runtime.decimalFromText(scope.s), String(scope.i))
```
Runtime helpers: decimalFormat, decimalFromText, decimalGt, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalGt(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalFormat, decimalFromText, decimalGt, decimalParse, decimalPow10
Python:
```
runtime.decimal_gt(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText, decimalGt
Kotlin:
```
Runtime.decimalGt(Runtime.decimalFromText(scope.s), (scope.i).toString())
```
Runtime helpers: decimalFromText, decimalGt, decimalParse
Swift:
```
(try Runtime.decimalGt((try Runtime.decimalFromText(scope.s)), String(describing: scope.i)))
```
Runtime helpers: decimalFormat, decimalFromText, decimalGt, decimalParse, decimalScale

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/frontend/loyalty-wallet/BzW_I5R-WPKqbhvxTdNaJ.yaml at ApplyStampBonus.steps.2.action.cases.0:
```yaml
condition: ${decimal.gt(0.0, input.spend)}
```

### function decimal.gte
A system function of the expression language: its call form and its result. What it does: whether the first is greater or equal, compared exactly.

#### Facts
A call the validator accepts: `${decimal.gte(a, b)}` (where a: int, b: int), of type bool.
The a argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
The b argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.round(value: int | double | decimal, scale: int) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`

#### Fields
`decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.gte (decimal.gte(i, j))
DSL:
```
${decimal.gte(i, j)}
```
TypeScript:
```
runtime.decimalGte(String(scope.i), String(scope.j))
```
Runtime helpers: decimalGte, decimalScale
Go:
```
x1 := runtime.DecimalGte(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGte, decimalParse, decimalPow10
Python:
```
runtime.decimal_gte(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalGte
Kotlin:
```
Runtime.decimalGte((scope.i).toString(), (scope.j).toString())
```
Runtime helpers: decimalGte, decimalParse
Swift:
```
(try Runtime.decimalGte(String(describing: scope.i), String(describing: scope.j)))
```
Runtime helpers: decimalGte, decimalParse
##### fn.decimal.gte (decimal.gte(d, i))
DSL:
```
${decimal.gte(d, i)}
```
TypeScript:
```
runtime.decimalGte(String(scope.d), String(scope.i))
```
Runtime helpers: decimalGte, decimalScale
Go:
```
x1 := runtime.DecimalGte(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGte, decimalParse, decimalPow10
Python:
```
runtime.decimal_gte(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalGte
Kotlin:
```
Runtime.decimalGte((scope.d).toString(), (scope.i).toString())
```
Runtime helpers: decimalGte, decimalParse
Swift:
```
(try Runtime.decimalGte(String(describing: scope.d), String(describing: scope.i)))
```
Runtime helpers: decimalGte, decimalParse
##### fn.decimal.gte (decimal.gte(decimal.parse(s), i))
DSL:
```
${decimal.gte(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalGte(runtime.decimalFromText(scope.s), String(scope.i))
```
Runtime helpers: decimalFormat, decimalFromText, decimalGte, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalGte(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalFormat, decimalFromText, decimalGte, decimalParse, decimalPow10
Python:
```
runtime.decimal_gte(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText, decimalGte
Kotlin:
```
Runtime.decimalGte(Runtime.decimalFromText(scope.s), (scope.i).toString())
```
Runtime helpers: decimalFromText, decimalGte, decimalParse
Swift:
```
(try Runtime.decimalGte((try Runtime.decimalFromText(scope.s)), String(describing: scope.i)))
```
Runtime helpers: decimalFormat, decimalFromText, decimalGte, decimalParse, decimalScale

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/backend/promotions/g-l3IgnVlxxkQJ5n_i0LF.yaml at SimulateStorePriceDrop.steps.2.action.steps.0.action.cases.0:
```yaml
condition: ${decimal.gte(0.0, simulatedSku.listPrice)}
```

### function decimal.round
A system function of the expression language: its call form and its result. What it does: rounds to `scale` fractional digits, halves away from zero; a negative scale rounds to tens, hundreds: `decimal.round(input.price, 2)` is money.

#### Facts
A call the validator accepts: `${decimal.round(value, scale)}` (where value: int, scale: int), of type decimal.
The value argument (int | double | decimal) comes from: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.from_double(value: double) → decimal`; `decimal.parse(text: string) → decimal`
Its result (decimal) goes on to: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`

#### Fields
`decimal.round(value: int | double | decimal, scale: int) → decimal`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.round (decimal.round(i, j))
DSL:
```
${decimal.round(i, j)}
```
TypeScript:
```
runtime.decimalRound(String(scope.i), scope.j)
```
Runtime helpers: decimalDivRound, decimalFormat, decimalRound, decimalScale
Go:
```
x1 := runtime.DecimalRound(strconv.FormatInt(scope.i, 10), scope.j)
x1
```
Imports: strconv
Runtime helpers: decimalDivRound, decimalFormat, decimalParse, decimalPow10, decimalRound
Python:
```
runtime.decimal_round(scope.i, scope.j)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalRound
Kotlin:
```
Runtime.decimalRound((scope.i).toString(), scope.j)
```
Runtime helpers: decimalParse, decimalRound
Swift:
```
(try Runtime.decimalRound(String(describing: scope.i), scope.j))
```
Runtime helpers: decimalFormat, decimalParse, decimalRound
##### fn.decimal.round (decimal.round(d, i))
DSL:
```
${decimal.round(d, i)}
```
TypeScript:
```
runtime.decimalRound(String(scope.d), scope.i)
```
Runtime helpers: decimalDivRound, decimalFormat, decimalRound, decimalScale
Go:
```
x1 := runtime.DecimalRound(strconv.FormatFloat(scope.d, 'g', -1, 64), scope.i)
x1
```
Imports: strconv
Runtime helpers: decimalDivRound, decimalFormat, decimalParse, decimalPow10, decimalRound
Python:
```
runtime.decimal_round(scope.d, scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalRound
Kotlin:
```
Runtime.decimalRound((scope.d).toString(), scope.i)
```
Runtime helpers: decimalParse, decimalRound
Swift:
```
(try Runtime.decimalRound(String(describing: scope.d), scope.i))
```
Runtime helpers: decimalFormat, decimalParse, decimalRound
##### fn.decimal.round (decimal.round(decimal.parse(s), i))
DSL:
```
${decimal.round(decimal.parse(s), i)}
```
TypeScript:
```
runtime.decimalRound(runtime.decimalFromText(scope.s), scope.i)
```
Runtime helpers: decimalDivRound, decimalFormat, decimalFromText, decimalRound, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalRound(x1, scope.i)
x2
```
Runtime helpers: decimalDivRound, decimalFormat, decimalFromText, decimalParse, decimalPow10, decimalRound
Python:
```
runtime.decimal_round(runtime.decimal_from_text(scope.s), scope.i)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText, decimalRound
Kotlin:
```
Runtime.decimalRound(Runtime.decimalFromText(scope.s), scope.i)
```
Runtime helpers: decimalFromText, decimalParse, decimalRound
Swift:
```
(try Runtime.decimalRound((try Runtime.decimalFromText(scope.s)), scope.i))
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalRound, decimalScale

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/backend/reporting/62ibcTXReSWG6eK1cHM-Q.yaml at SumStoreSalesTotals.steps.4.action:
```yaml
value: ${decimal.round(salesSum, 2)}
```

### function decimal.from_double
A system function of the expression language: its call form and its result. What it does: the decimal a double prints as; the same as passing the double on.

#### Facts
A call the validator accepts: `${decimal.from_double(value)}` (where value: double), of type decimal.
Its result (decimal) goes on to: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.round(value: int | double | decimal, scale: int) → decimal`

#### Fields
`decimal.from_double(value: double) → decimal`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.from_double (decimal.from_double(d))
DSL:
```
${decimal.from_double(d)}
```
TypeScript:
```
String(scope.d)
```
Go:
```
strconv.FormatFloat(scope.d, 'g', -1, 64)
```
Imports: strconv
Python:
```
repr(scope.d)
```
Kotlin:
```
(scope.d).toString()
```
Swift:
```
String(describing: scope.d)
```

### function decimal.parse
A system function of the expression language: its call form and its result. What it does: the exact decimal written in text (`"12.50"`); text that is not a decimal number raises DECIMAL_PARSE_FAILED, never answers zero.

#### Facts
A call the validator accepts: `${decimal.parse(text)}` (where text: string), of type decimal.
Its result (decimal) goes on to: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.round(value: int | double | decimal, scale: int) → decimal`

#### Fields
`decimal.parse(text: string) → decimal`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.decimal.parse (decimal.parse(s))
DSL:
```
${decimal.parse(s)}
```
TypeScript:
```
runtime.decimalFromText(scope.s)
```
Runtime helpers: decimalFormat, decimalFromText, decimalScale
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x1
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalPow10
Python:
```
runtime.decimal_from_text(scope.s)
```
Imports: runtime
Runtime helpers: decimalAdd, decimalFromText
Kotlin:
```
Runtime.decimalFromText(scope.s)
```
Runtime helpers: decimalFromText, decimalParse
Swift:
```
(try Runtime.decimalFromText(scope.s))
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalScale

### function text.upper
A system function of the expression language: its call form and its result. What it does: the text in upper case.

#### Facts
A call the validator accepts: `${text.upper(value)}` (where value: string), of type string.
The value argument (string) comes from: `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.upper(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.upper (text.upper(s))
DSL:
```
${text.upper(s)}
```
TypeScript:
```
scope.s.toUpperCase()
```
Go:
```
strings.ToUpper(scope.s)
```
Imports: strings
Python:
```
scope.s.upper()
```
Kotlin:
```
scope.s.uppercase()
```
Swift:
```
scope.s.uppercased()
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.3.action.entries.0:
```yaml
value: ${text.upper(myString)}
```

### function text.lower
A system function of the expression language: its call form and its result. What it does: the text in lower case.

#### Facts
A call the validator accepts: `${text.lower(value)}` (where value: string), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.lower(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.lower (text.lower(s))
DSL:
```
${text.lower(s)}
```
TypeScript:
```
scope.s.toLowerCase()
```
Go:
```
strings.ToLower(scope.s)
```
Imports: strings
Python:
```
scope.s.lower()
```
Kotlin:
```
scope.s.lowercase()
```
Swift:
```
scope.s.lowercased()
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.3:
```yaml
value: ${text.lower(myString)}
```

### function text.trim
A system function of the expression language: its call form and its result. What it does: the text without the white space at both ends.

#### Facts
A call the validator accepts: `${text.trim(value)}` (where value: string), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.trim(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.trim (text.trim(s))
DSL:
```
${text.trim(s)}
```
TypeScript:
```
runtime.textTrim(scope.s)
```
Runtime helpers: textTrim
Go:
```
runtime.TextTrim(scope.s)
```
Runtime helpers: textTrim
Python:
```
runtime.text_trim(scope.s)
```
Imports: runtime
Runtime helpers: textTrim
Kotlin:
```
Runtime.textTrim(scope.s)
```
Runtime helpers: textTrim
Swift:
```
Runtime.textTrim(scope.s)
```
Runtime helpers: textTrim

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.4:
```yaml
value: ${text.trim(myString)}
```

### function text.len
A system function of the expression language: its call form and its result. What it does: the number of code points.

#### Facts
A call the validator accepts: `${text.len(value)}` (where value: string), of type int.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`

#### Fields
`text.len(value: string) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.len (text.len(s))
DSL:
```
${text.len(s)}
```
TypeScript:
```
[...scope.s].length
```
Go:
```
int64(utf8.RuneCountInString(scope.s))
```
Imports: unicode/utf8
Python:
```
len(scope.s)
```
Kotlin:
```
Runtime.textLen(scope.s)
```
Runtime helpers: textLen
Swift:
```
Int64(scope.s.unicodeScalars.count)
```

#### Rules the validators hold it to
- Refused with "Cannot pass an optional value to 'text.len': input.nick is declared as string but may be left out, and parameter 'value' needs a value that is always there — wrap it in default(value, fallback) to provide a non-null fallback: default(input.nick, "").": A function reads its arguments, so one that may be absent is coalesced first: `${text.len(default(input.nick, ""))}`. Wrap the argument, not the call. The conversions `int(v)`, `double(v)`, `string(v)` and `bool(v)` read an absent value as the zero of its type, and `type(v)` and `json.marshal(v)` take it as it stands. A header, query parameter or cookie that is not `required` is such a value too, the headers a security scheme brings among them.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.0:
```yaml
value: ${text.len(myString)}
```

### function text.split
A system function of the expression language: its call form and its result. What it does: the parts between each separator: `text.split("a,b", ",")` is `["a", "b"]`.

#### Facts
A call the validator accepts: `${text.split(value, separator)}` (where value: string, separator: string), of type list<string>.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The separator argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (list<string>) goes on to: `text.join(list: list<string>, separator: string) → string`

#### Fields
`text.split(value: string, separator: string) → list<string>`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.split (text.split(s, s2))
DSL:
```
${text.split(s, s2)}
```
TypeScript:
```
scope.s.split(scope.s2)
```
Go:
```
strings.Split(scope.s, scope.s2)
```
Imports: strings
Python:
```
scope.s.split(scope.s2)
```
Kotlin:
```
scope.s.split(scope.s2)
```
Swift:
```
scope.s.components(separatedBy: scope.s2)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/frontend/barista-console/YyFtsHw-bcH7qA7k0y7H1.yaml at PollOpenTickets.steps.4.action:
```yaml
in: ${text.split(pollNote, ";")}
```

### function text.join
A system function of the expression language: its call form and its result. What it does: the strings of the list with the separator between them.

#### Facts
A call the validator accepts: `${text.join(list, separator)}` (where list: list<string>, separator: string), of type string.
The list argument (list<string>) comes from: `text.split(value: string, separator: string) → list<string>`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`
The separator argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.join(list: list<string>, separator: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.join (text.join(names, ", "))
DSL:
```
${text.join(names, ", ")}
```
TypeScript:
```
scope.names.join(", ")
```
Go:
```
strings.Join(scope.names, ", ")
```
Imports: strings
Python:
```
", ".join(scope.names)
```
Kotlin:
```
scope.names.joinToString(", ")
```
Swift:
```
scope.names.joined(separator: ", ")
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.9:
```yaml
value: ${text.join(myList, "-")}
```

### function text.starts_with
A system function of the expression language: its call form and its result. What it does: whether the text begins with the prefix.

#### Facts
A call the validator accepts: `${text.starts_with(value, prefix)}` (where value: string, prefix: string), of type bool.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The prefix argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`

#### Fields
`text.starts_with(value: string, prefix: string) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.starts_with (text.starts_with(s, s2))
DSL:
```
${text.starts_with(s, s2)}
```
TypeScript:
```
scope.s.startsWith(scope.s2)
```
Go:
```
strings.HasPrefix(scope.s, scope.s2)
```
Imports: strings
Python:
```
scope.s.startswith(scope.s2)
```
Kotlin:
```
scope.s.startsWith(scope.s2)
```
Swift:
```
scope.s.hasPrefix(scope.s2)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/backend/loyalty/4XEOG3_3n12H3Qia1qDbd.yaml at AccrueSingleLinePoints.steps.3.action.cases.1:
```yaml
condition: ${text.starts_with(input.sku, "bean-")}
```

### function text.ends_with
A system function of the expression language: its call form and its result. What it does: whether the text ends with the suffix.

#### Facts
A call the validator accepts: `${text.ends_with(value, suffix)}` (where value: string, suffix: string), of type bool.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The suffix argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`

#### Fields
`text.ends_with(value: string, suffix: string) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.ends_with (text.ends_with(s, s2))
DSL:
```
${text.ends_with(s, s2)}
```
TypeScript:
```
scope.s.endsWith(scope.s2)
```
Go:
```
strings.HasSuffix(scope.s, scope.s2)
```
Imports: strings
Python:
```
scope.s.endswith(scope.s2)
```
Kotlin:
```
scope.s.endsWith(scope.s2)
```
Swift:
```
scope.s.hasSuffix(scope.s2)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/backend/loyalty/4XEOG3_3n12H3Qia1qDbd.yaml at ReadRewardCost.steps.3.action.cases.1:
```yaml
condition: ${text.ends_with(input.storeId, "-campus")}
```

### function text.contains
A system function of the expression language: its call form and its result. What it does: whether the search text occurs in the text.

#### Facts
A call the validator accepts: `${text.contains(value, search)}` (where value: string, search: string), of type bool.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The search argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`

#### Fields
`text.contains(value: string, search: string) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.contains (text.contains(s, s2))
DSL:
```
${text.contains(s, s2)}
```
TypeScript:
```
scope.s.includes(scope.s2)
```
Go:
```
strings.Contains(scope.s, scope.s2)
```
Imports: strings
Python:
```
(scope.s2 in scope.s)
```
Kotlin:
```
scope.s.contains(scope.s2)
```
Swift:
```
scope.s.contains(scope.s2)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.5:
```yaml
value: ${text.contains(myString, "HELLO")}
```

### function text.replace
A system function of the expression language: its call form and its result. What it does: every occurrence of the search text replaced, literally (no pattern).

#### Facts
A call the validator accepts: `${text.replace(value, search, replacement)}` (where value: string, search: string, replacement: string), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The search argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The replacement argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.replace(value: string, search: string, replacement: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.replace (text.replace(s, s2, s2))
DSL:
```
${text.replace(s, s2, s2)}
```
TypeScript:
```
scope.s.replaceAll(scope.s2, scope.s2)
```
Go:
```
strings.ReplaceAll(scope.s, scope.s2, scope.s2)
```
Imports: strings
Python:
```
scope.s.replace(scope.s2, scope.s2)
```
Kotlin:
```
scope.s.replace(scope.s2, scope.s2)
```
Swift:
```
scope.s.replacingOccurrences(of: scope.s2, with: scope.s2)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.6:
```yaml
value: ${text.replace(myString, "HELLO", "HI")}
```

### function text.substring
A system function of the expression language: its call form and its result. What it does: the code points from `start` included to `end` excluded, zero-based: `text.substring("hello", 1, 3)` is `"el"`.

#### Facts
A call the validator accepts: `${text.substring(value, start, end)}` (where value: string, start: int, end: int), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The start argument (int) comes from: `text.len(value: string) → int`; `text.index_of(value: string, search: string) → int`
The end argument (int) comes from: `text.len(value: string) → int`; `text.index_of(value: string, search: string) → int`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.substring(value: string, start: int, end: int) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.substring (text.substring(s, i, j))
DSL:
```
${text.substring(s, i, j)}
```
TypeScript:
```
runtime.textSubstring(scope.s, scope.i, scope.j)
```
Runtime helpers: textSubstring
Go:
```
runtime.TextSubstring(scope.s, scope.i, scope.j)
```
Runtime helpers: textSubstring
Python:
```
runtime.text_substring(scope.s, scope.i, scope.j)
```
Imports: runtime
Runtime helpers: textSubstring
Kotlin:
```
Runtime.textSubstring(scope.s, scope.i, scope.j)
```
Runtime helpers: textSubstring
Swift:
```
Runtime.textSubstring(scope.s, scope.i, scope.j)
```
Runtime helpers: textSubstring

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.7:
```yaml
value: ${text.substring(myString, 0, 3)}
```

### function text.index_of
A system function of the expression language: its call form and its result. What it does: the zero-based code-point position of the first occurrence, -1 when absent.

#### Facts
A call the validator accepts: `${text.index_of(value, search)}` (where value: string, search: string), of type int.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The search argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`

#### Fields
`text.index_of(value: string, search: string) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.index_of (text.index_of(s, s2))
DSL:
```
${text.index_of(s, s2)}
```
TypeScript:
```
runtime.textIndexOf(scope.s, scope.s2)
```
Runtime helpers: textIndexOf
Go:
```
runtime.TextIndexOf(scope.s, scope.s2)
```
Runtime helpers: textIndexOf
Python:
```
scope.s.find(scope.s2)
```
Kotlin:
```
Runtime.textIndexOf(scope.s, scope.s2)
```
Runtime helpers: textIndexOf
Swift:
```
Runtime.textIndexOf(scope.s, scope.s2)
```
Runtime helpers: textIndexOf

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/LtmbSbx1FbWzOxX909__U.yaml at ValidatePaywallProductsOnScreen.steps.5.action.cases.0:
```yaml
condition: ${text.index_of(paymentKind, "Stripe") == 0}
```

### function text.match_regex
A system function of the expression language: its call form and its result. What it does: whether the pattern matches ANY part of the text; anchor it, `"^[A-Z]{3}$"`, to match the whole text. A pattern that does not compile raises REGEX_COMPILE_FAILED.

#### Facts
A call the validator accepts: `${text.match_regex(value, pattern)}` (where value: string, pattern: string), of type bool.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The pattern argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`

#### Fields
`text.match_regex(value: string, pattern: string) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.match_regex (text.match_regex(s, s2))
DSL:
```
${text.match_regex(s, s2)}
```
TypeScript:
```
runtime.textMatchRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textMatchRegex
Go:
```
x1 := runtime.TextMatchRegex(scope.s, scope.s2)
x1
```
Runtime helpers: regexCompile, textMatchRegex
Python:
```
runtime.text_match_regex(scope.s, scope.s2)
```
Imports: runtime
Runtime helpers: regexCompile, textMatchRegex
Kotlin:
```
Runtime.textMatchRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textMatchRegex
Swift:
```
(try Runtime.textMatchRegex(scope.s, scope.s2))
```
Runtime helpers: regexCompile, textMatchRegex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.6.action.entries.0:
```yaml
value: ${text.match_regex(myString, "^[A-Z]+$")}
```

### function text.find_all_regex
A system function of the expression language: its call form and its result. What it does: every non-overlapping match of the pattern, in order.

#### Facts
A call the validator accepts: `${text.find_all_regex(value, pattern)}` (where value: string, pattern: string), of type list<string>.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The pattern argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (list<string>) goes on to: `text.join(list: list<string>, separator: string) → string`

#### Fields
`text.find_all_regex(value: string, pattern: string) → list<string>`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.find_all_regex (text.find_all_regex(s, s2))
DSL:
```
${text.find_all_regex(s, s2)}
```
TypeScript:
```
runtime.textFindAllRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textFindAllRegex
Go:
```
x1 := runtime.TextFindAllRegex(scope.s, scope.s2)
x1
```
Runtime helpers: regexCompile, textFindAllRegex
Python:
```
runtime.text_find_all_regex(scope.s, scope.s2)
```
Imports: runtime
Runtime helpers: regexCompile, textFindAllRegex
Kotlin:
```
Runtime.textFindAllRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textFindAllRegex
Swift:
```
(try Runtime.textFindAllRegex(scope.s, scope.s2))
```
Runtime helpers: regexCompile, textFindAllRegex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.6.action.entries.1:
```yaml
value: ${text.find_all_regex(myString, "[A-Z]+")}
```

### function text.replace_regex
A system function of the expression language: its call form and its result. What it does: every match of the pattern replaced; the replacement refers to the groups as `$1` .. `$9`.

#### Facts
A call the validator accepts: `${text.replace_regex(value, pattern, replacement)}` (where value: string, pattern: string, replacement: string), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The pattern argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The replacement argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.replace_regex(value: string, pattern: string, replacement: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.replace_regex (text.replace_regex(s, s2, s2))
DSL:
```
${text.replace_regex(s, s2, s2)}
```
TypeScript:
```
runtime.textReplaceRegex(scope.s, scope.s2, scope.s2)
```
Runtime helpers: regexCompile, textExpandTemplate, textReplaceRegex
Go:
```
x1 := runtime.TextReplaceRegex(scope.s, scope.s2, scope.s2)
x1
```
Runtime helpers: regexCompile, textExpandTemplate, textReplaceRegex
Python:
```
runtime.text_replace_regex(scope.s, scope.s2, scope.s2)
```
Imports: runtime
Runtime helpers: regexCompile, textExpandTemplate, textReplaceRegex
Kotlin:
```
Runtime.textReplaceRegex(scope.s, scope.s2, scope.s2)
```
Runtime helpers: regexCompile, textExpandTemplate, textReplaceRegex
Swift:
```
(try Runtime.textReplaceRegex(scope.s, scope.s2, scope.s2))
```
Runtime helpers: regexCompile, textExpandTemplate, textReplaceRegex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.6.action.entries.2:
```yaml
value: ${text.replace_regex(myString, "[aeiou]", "*")}
```

### function text.uuid
A system function of the expression language: its call form and its result. What it does: with no argument a fresh random uuid (v4); with text, that text named a uuid: the cast a string needs to reach a `uuid` slot.

#### Facts
A call the validator accepts: `${text.uuid()}`, of type uuid.
The value argument (string | uuid) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`

#### Fields
`text.uuid(value?: string | uuid) → uuid`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.uuid (text.uuid())
DSL:
```
${text.uuid()}
```
TypeScript:
```
crypto.randomUUID()
```
Go:
```
runtime.TextUuid()
```
Runtime helpers: textUuid
Python:
```
str(uuid.uuid4())
```
Imports: uuid
Kotlin:
```
java.util.UUID.randomUUID()
```
Swift:
```
UUID()
```
##### fn.text.uuid (text.uuid(s))
DSL:
```
${text.uuid(s)}
```
TypeScript:
```
runtime.parseUuid(scope.s)
```
Runtime helpers: parseUuid
Go:
```
x1 := runtime.ParseUUID(scope.s)
x1
```
Runtime helpers: parseUuid
Python:
```
runtime.parse_uuid(scope.s)
```
Imports: runtime
Runtime helpers: parseUuid
Kotlin:
```
Runtime.parseUuid(scope.s)
```
Runtime helpers: parseUuid
Swift:
```
(try Runtime.parseUuid(scope.s))
```
Runtime helpers: parseUuid

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/database/d3Fq8Zt.yaml at Customers.defaults:
```yaml
id: ${text.uuid()}
```

### function text.pad_start
A system function of the expression language: its call form and its result. What it does: the text padded at its start with `char` up to `length` code points.

#### Facts
A call the validator accepts: `${text.pad_start(value, length, char)}` (where value: string, length: int, char: string), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The length argument (int) comes from: `text.len(value: string) → int`; `text.index_of(value: string, search: string) → int`
The char argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.pad_start(value: string, length: int, char: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.pad_start (text.pad_start(s, i, s2))
DSL:
```
${text.pad_start(s, i, s2)}
```
TypeScript:
```
runtime.textPadStart(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadStart
Go:
```
runtime.TextPadStart(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadStart
Python:
```
runtime.text_pad_start(scope.s, scope.i, scope.s2)
```
Imports: runtime
Runtime helpers: textPadStart
Kotlin:
```
Runtime.textPadStart(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadStart
Swift:
```
Runtime.textPadStart(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadStart

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.10:
```yaml
value: ${text.pad_start(string(myInt), 5, "0")}
```

### function text.pad_end
A system function of the expression language: its call form and its result. What it does: the text padded at its end with `char` up to `length` code points.

#### Facts
A call the validator accepts: `${text.pad_end(value, length, char)}` (where value: string, length: int, char: string), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The length argument (int) comes from: `text.len(value: string) → int`; `text.index_of(value: string, search: string) → int`
The char argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.pad_end(value: string, length: int, char: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.pad_end (text.pad_end(s, i, s2))
DSL:
```
${text.pad_end(s, i, s2)}
```
TypeScript:
```
runtime.textPadEnd(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadEnd
Go:
```
runtime.TextPadEnd(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadEnd
Python:
```
runtime.text_pad_end(scope.s, scope.i, scope.s2)
```
Imports: runtime
Runtime helpers: textPadEnd
Kotlin:
```
Runtime.textPadEnd(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadEnd
Swift:
```
Runtime.textPadEnd(scope.s, scope.i, scope.s2)
```
Runtime helpers: textPadEnd

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.11:
```yaml
value: ${text.pad_end(myString, 10, ".")}
```

### function text.repeat
A system function of the expression language: its call form and its result. What it does: the text repeated `count` times.

#### Facts
A call the validator accepts: `${text.repeat(value, count)}` (where value: string, count: int), of type string.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`
The count argument (int) comes from: `text.len(value: string) → int`; `text.index_of(value: string, search: string) → int`
Its result (string) goes on to: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.repeat(value: string, count: int) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.repeat (text.repeat(s, i))
DSL:
```
${text.repeat(s, i)}
```
TypeScript:
```
scope.s.repeat(scope.i)
```
Go:
```
strings.Repeat(scope.s, int(scope.i))
```
Imports: strings
Python:
```
(scope.s * scope.i)
```
Kotlin:
```
scope.s.repeat(scope.i.toInt())
```
Swift:
```
String(repeating: scope.s, count: Int(scope.i))
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.5.action.entries.12:
```yaml
value: ${text.repeat("-", 20)}
```

### function text.capture_regex
A system function of the expression language: its call form and its result. What it does: the groups `(...)` captured by the first match, in order; an empty list when nothing matches.

#### Facts
A call the validator accepts: `${text.capture_regex(value, pattern)}` (where value: string, pattern: string), of type list<string>.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The pattern argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (list<string>) goes on to: `text.join(list: list<string>, separator: string) → string`

#### Fields
`text.capture_regex(value: string, pattern: string) → list<string>`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.capture_regex (text.capture_regex(s, s2))
DSL:
```
${text.capture_regex(s, s2)}
```
TypeScript:
```
runtime.textCaptureRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textCaptureRegex
Go:
```
x1 := runtime.TextCaptureRegex(scope.s, scope.s2)
x1
```
Runtime helpers: regexCompile, textCaptureRegex
Python:
```
runtime.text_capture_regex(scope.s, scope.s2)
```
Imports: runtime
Runtime helpers: regexCompile, textCaptureRegex
Kotlin:
```
Runtime.textCaptureRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textCaptureRegex
Swift:
```
(try Runtime.textCaptureRegex(scope.s, scope.s2))
```
Runtime helpers: regexCompile, textCaptureRegex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/_r9ZOMgtqxcFyS4vlygxa.yaml at ExtractSpreadsheetId.steps.0.action.entries.0:
```yaml
value: ${text.capture_regex(input.link, "/d/([a-zA-Z0-9_-]+)")}
```

### function text.split_regex
A system function of the expression language: its call form and its result. What it does: the parts between the matches of the pattern.

#### Facts
A call the validator accepts: `${text.split_regex(value, pattern)}` (where value: string, pattern: string), of type list<string>.
The value argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
The pattern argument (string) comes from: `text.upper(value: string) → string`; `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (list<string>) goes on to: `text.join(list: list<string>, separator: string) → string`

#### Fields
`text.split_regex(value: string, pattern: string) → list<string>`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.text.split_regex (text.split_regex(s, s2))
DSL:
```
${text.split_regex(s, s2)}
```
TypeScript:
```
runtime.textSplitRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textSplitRegex
Go:
```
x1 := runtime.TextSplitRegex(scope.s, scope.s2)
x1
```
Runtime helpers: regexCompile, textSplitRegex
Python:
```
runtime.text_split_regex(scope.s, scope.s2)
```
Imports: runtime
Runtime helpers: regexCompile, textSplitRegex
Kotlin:
```
Runtime.textSplitRegex(scope.s, scope.s2)
```
Runtime helpers: regexCompile, textSplitRegex
Swift:
```
(try Runtime.textSplitRegex(scope.s, scope.s2))
```
Runtime helpers: regexCompile, textSplitRegex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.6.action.entries.4:
```yaml
value: ${text.split_regex("one1two2three", "[0-9]")}
```

### function list.len
A system function of the expression language: its call form and its result. What it does: the number of elements.

#### Facts
A call the validator accepts: `${list.len(list)}` (where list: list), of type int.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.len(list: list) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.len (list.len(xs))
DSL:
```
${list.len(xs)}
```
TypeScript:
```
scope.xs.length
```
Go:
```
int64(len(scope.xs))
```
Python:
```
len(scope.xs)
```
Kotlin:
```
scope.xs.size.toLong()
```
Swift:
```
Int64(scope.xs.count)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.0:
```yaml
value: ${list.len(myList)}
```

### function list.contains
A system function of the expression language: its call form and its result. What it does: whether an element equal to the given one (deep equality) is in the list.

#### Facts
A call the validator accepts: `${list.contains(list, element)}` (where list: list, element: string), of type bool.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.contains(list: list, element: any) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.contains (list.contains(xs, i))
DSL:
```
${list.contains(xs, i)}
```
TypeScript:
```
scope.xs.includes(scope.i)
```
Go:
```
slices.Contains(scope.xs, scope.i)
```
Imports: slices
Python:
```
(scope.i in scope.xs)
```
Kotlin:
```
scope.xs.contains(scope.i)
```
Swift:
```
scope.xs.contains(scope.i)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.1:
```yaml
value: ${list.contains(myList, "one")}
```

### function list.concat
A system function of the expression language: its call form and its result. What it does: a new list: the elements of `a` then those of `b`.

#### Facts
A call the validator accepts: `${list.concat(a, b)}` (where a: list, b: list), of type list.
The a argument (list) comes from: `list.zip(a: list, b: list) → list`
The b argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.concat(a: list, b: list) → a list of the first argument's elements and the added ones`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.concat (list.concat(xs, ys))
DSL:
```
${list.concat(xs, ys)}
```
TypeScript:
```
[...scope.xs, ...scope.ys]
```
Go:
```
runtime.ListConcat(scope.xs, scope.ys)
```
Runtime helpers: listConcat
Python:
```
(scope.xs + scope.ys)
```
Kotlin:
```
(scope.xs + scope.ys)
```
Swift:
```
(scope.xs + scope.ys)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.4:
```yaml
value: ${list.concat(myList, ["three", "four"])}
```

### function list.prepend
A system function of the expression language: its call form and its result. What it does: a new list with the element first.

#### Facts
A call the validator accepts: `${list.prepend(list, element)}` (where list: list, element: string), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.prepend(list: list, element: any) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.prepend (list.prepend(xs, i))
DSL:
```
${list.prepend(xs, i)}
```
TypeScript:
```
[scope.i, ...scope.xs]
```
Go:
```
append([]int64{scope.i}, scope.xs...)
```
Python:
```
([scope.i] + scope.xs)
```
Kotlin:
```
(listOf(scope.i) + scope.xs)
```
Swift:
```
([scope.i] + scope.xs)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.3:
```yaml
value: ${list.prepend(myList, "minus-one")}
```

### function list.append
A system function of the expression language: its call form and its result. What it does: a new list with the element last.

#### Facts
A call the validator accepts: `${list.append(list, element)}` (where list: list, element: string), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.append(list: list, element: any) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.append (list.append(xs, i))
DSL:
```
${list.append(xs, i)}
```
TypeScript:
```
[...scope.xs, scope.i]
```
Go:
```
slices.Concat(scope.xs, []int64{scope.i})
```
Imports: slices
Python:
```
(scope.xs + [scope.i])
```
Kotlin:
```
(scope.xs + listOf(scope.i))
```
Swift:
```
(scope.xs + [scope.i])
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/nvc8hG-hiop-d--BwaVjt.yaml at RunScreenImage.steps.5.action.steps.1.action.entries.0:
```yaml
value: ${list.append(images, image)}
```

### function list.slice
A system function of the expression language: its call form and its result. What it does: a new list of the elements from `start` included to `end` excluded, zero-based.

#### Facts
A call the validator accepts: `${list.slice(list, start, end)}` (where list: list, start: int, end: int), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`
The start argument (int) comes from: `list.len(list: list) → int`; `list.find_index(list: list, fn: (item) => … or (item, index) => …) → int`
The end argument (int) comes from: `list.len(list: list) → int`; `list.find_index(list: list, fn: (item) => … or (item, index) => …) → int`

#### Fields
`list.slice(list: list, start: int, end: int) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.slice (list.slice(xs, i, j))
DSL:
```
${list.slice(xs, i, j)}
```
TypeScript:
```
scope.xs.slice(scope.i, scope.j)
```
Go:
```
runtime.SliceList(scope.xs, scope.i, scope.j)
```
Runtime helpers: sliceList
Python:
```
scope.xs[scope.i:scope.j]
```
Kotlin:
```
scope.xs.drop(scope.i.toInt().coerceAtLeast(0)).take((scope.j.toInt() - scope.i.toInt()).coerceAtLeast(0))
```
Swift:
```
({ let x1 = max(0, Int(scope.i)); let x2 = max(0, Int(scope.j)); return Array(scope.xs.dropFirst(x1).prefix(max(0, x2 - x1))) }())
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.5:
```yaml
value: ${list.slice(myList, 0, 2)}
```

### function list.reverse
A system function of the expression language: its call form and its result. What it does: a new list in reverse order.

#### Facts
A call the validator accepts: `${list.reverse(list)}` (where list: list), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.reverse(list: list) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.reverse (list.reverse(xs))
DSL:
```
${list.reverse(xs)}
```
TypeScript:
```
[...scope.xs].reverse()
```
Go:
```
runtime.ListReverse(scope.xs)
```
Runtime helpers: listReverse
Python:
```
list(reversed(scope.xs))
```
Kotlin:
```
scope.xs.reversed()
```
Swift:
```
Array(scope.xs.reversed())
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.6:
```yaml
value: ${list.reverse(myList)}
```

### function list.sort
A system function of the expression language: its call form and its result. What it does: a new list in ascending order; the elements are all `int`, all `double` or all `string`.

#### Facts
A call the validator accepts: `${list.sort(list)}` (where list: list<int>), of type list<int>.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.sort(list: list) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.sort (list.sort(xs))
DSL:
```
${list.sort(xs)}
```
TypeScript:
```
[...scope.xs].sort((a, b) => a < b ? -1 : a > b ? 1 : 0)
```
Go:
```
runtime.ListSort(scope.xs)
```
Runtime helpers: listSort
Python:
```
sorted(scope.xs)
```
Kotlin:
```
scope.xs.sorted()
```
Swift:
```
scope.xs.sorted()
```

#### Rules the validators hold it to
- Refused with "Function 'list.sort' cannot order a list of boolean: it orders elements declared as integer, number or string, dates and date-times included, that are always there — map them to one of these types first: list.sort(list.map(input.flags, (x) => ...)).": Give absent elements a value first (`list.map(xs, (x) => default(x, 0))`), or map a list of objects to the one field to order.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.7:
```yaml
value: ${list.sort(myList)}
```

### function list.set
A system function of the expression language: its call form and its result. What it does: a new list with the element at zero-based `index` replaced; give an index inside the list.

#### Facts
A call the validator accepts: `${list.set(list, index, value)}` (where list: list, index: int, value: string), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`
The index argument (int) comes from: `list.len(list: list) → int`; `list.find_index(list: list, fn: (item) => … or (item, index) => …) → int`

#### Fields
`list.set(list: list, index: int, value: any) → a list of the first argument's elements and the set value`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.set (list.set(xs, 0, i))
DSL:
```
${list.set(xs, 0, i)}
```
TypeScript:
```
scope.xs.map((x, j) => j === 0 ? scope.i : x)
```
Go:
```
runtime.ListSet(scope.xs, 0, scope.i)
```
Runtime helpers: listSet
Python:
```
[scope.i if i == 0 else x for i, x in enumerate(scope.xs)]
```
Kotlin:
```
scope.xs.mapIndexed { idx, item -> if (idx == 0) scope.i else item }
```
Swift:
```
({ var x: [Int64] = scope.xs; let x1 = Int(0); if x.indices.contains(x1) { x[x1] = scope.i }; return x }())
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.8:
```yaml
value: ${list.set(myList, 0, "ZERO")}
```

### function list.map
A system function of the expression language: its call form and its result. What it does: a new list of the lambda body for each element: `list.map(items, (item) => item.price)`.

#### Facts
A call the validator accepts: `${list.map(list, (item) => item)}` (where list: list), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.map(list: list, fn: (item) => … or (item, index) => …) → a list of the lambda body's type`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.map (list.map(xs, (x) => x * 2))
DSL:
```
${list.map(xs, (x) => x * 2)}
```
TypeScript:
```
scope.xs.map((x: number) => x * 2)
```
Go:
```
func() []int64 {
	out := make([]int64, 0, len(scope.xs))
	for _, x := range scope.xs { out = append(out, (x * 2)) }
	return out
}()
```
Python:
```
[(x * 2) for x in scope.xs]
```
Kotlin:
```
scope.xs.map({ x -> (x * 2L) })
```
Swift:
```
scope.xs.map({ x in (x * 2) })
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.10.action.entries.0:
```yaml
value: ${list.map(input.items, (x) => x.name)}
```

### function list.filter
A system function of the expression language: its call form and its result. What it does: a new list of the elements whose lambda body is `true`.

#### Facts
A call the validator accepts: `${list.filter(list, (item) => true)}` (where list: list), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.filter(list: list, fn: (item) => … or (item, index) => …) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.filter (list.filter(xs, (x) => x > 1))
DSL:
```
${list.filter(xs, (x) => x > 1)}
```
TypeScript:
```
scope.xs.filter((x: number) => x > 1)
```
Go:
```
func() []int64 {
	out := []int64{}
	for _, x := range scope.xs { if x > 1 { out = append(out, x) } }
	return out
}()
```
Python:
```
[x for x in scope.xs if (x > 1)]
```
Kotlin:
```
scope.xs.filter({ x -> (x > 1L) })
```
Swift:
```
scope.xs.filter({ x in (x > 1) })
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.10.action.entries.2:
```yaml
value: ${list.filter(input.items, (x) => x.active)}
```

### function list.find
A system function of the expression language: its call form and its result. What it does: the first element whose lambda body is `true`, or null when none: read it through `default(...)`.

#### Facts
A call the validator accepts: `${list.find(list, (item) => true)}` (where list: list), of type unknown.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.find(list: list, fn: (item) => … or (item, index) => …) → the list's element type, or null when nothing matches`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.find (list.find(xs, (x) => x > 1))
DSL:
```
${list.find(xs, (x) => x > 1)}
```
TypeScript:
```
(scope.xs.find((x: number) => x > 1) ?? 0)
```
Go:
```
func() int64 { for _, x := range scope.xs { if x > 1 { return x } }; var zero int64; return zero }()
```
Python:
```
next((x for x in scope.xs if (x > 1)), 0)
```
Kotlin:
```
(scope.xs.firstOrNull({ x -> (x > 1L) }) ?: 0L)
```
Swift:
```
(scope.xs.first(where: { x in (x > 1) }) ?? Int64(0))
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/frontend/android-builder-service/1ti-FrNKXOGG9IEA5b3gX.yaml at GetGuideByKey.steps.2.action:
```yaml
value: ${list.find(guides, (g) => true)}
```

### function list.find_index
A system function of the expression language: its call form and its result. What it does: the zero-based index of the first element whose lambda body is `true`, -1 when none.

#### Facts
A call the validator accepts: `${list.find_index(list, (item) => true)}` (where list: list), of type int.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.find_index(list: list, fn: (item) => … or (item, index) => …) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.find_index (list.find_index(xs, (x) => x > 1))
DSL:
```
${list.find_index(xs, (x) => x > 1)}
```
TypeScript:
```
scope.xs.findIndex((x: number) => x > 1)
```
Go:
```
int64(func() int { for i, x := range scope.xs { if x > 1 { return i } }; return -1 }())
```
Python:
```
next((i for i, x in enumerate(scope.xs) if (x > 1)), -1)
```
Kotlin:
```
scope.xs.indexOfFirst({ x -> (x > 1L) }).toLong()
```
Swift:
```
Int64(scope.xs.firstIndex(where: { x in (x > 1) }) ?? -1)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.10.action.entries.4:
```yaml
value: ${list.find_index(input.items, (x) => x.price > 100)}
```

### function list.every
A system function of the expression language: its call form and its result. What it does: whether the lambda body is `true` for every element (`true` on an empty list).

#### Facts
A call the validator accepts: `${list.every(list, (item) => true)}` (where list: list), of type bool.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.every(list: list, fn: (item) => … or (item, index) => …) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.every (list.every(xs, (x) => x > 1))
DSL:
```
${list.every(xs, (x) => x > 1)}
```
TypeScript:
```
scope.xs.every((x: number) => x > 1)
```
Go:
```
func() bool { for _, x := range scope.xs { if !(x > 1) { return false } }; return true }()
```
Python:
```
all((x > 1) for x in scope.xs)
```
Kotlin:
```
scope.xs.all({ x -> (x > 1L) })
```
Swift:
```
scope.xs.allSatisfy({ x in (x > 1) })
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.10.action.entries.5:
```yaml
value: ${list.every(input.items, (x) => x.active)}
```

### function list.some
A system function of the expression language: its call form and its result. What it does: whether the lambda body is `true` for at least one element.

#### Facts
A call the validator accepts: `${list.some(list, (item) => true)}` (where list: list), of type bool.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.some(list: list, fn: (item) => … or (item, index) => …) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.some (list.some(xs, (x) => x > 1))
DSL:
```
${list.some(xs, (x) => x > 1)}
```
TypeScript:
```
scope.xs.some((x: number) => x > 1)
```
Go:
```
func() bool { for _, x := range scope.xs { if x > 1 { return true } }; return false }()
```
Python:
```
any((x > 1) for x in scope.xs)
```
Kotlin:
```
scope.xs.any({ x -> (x > 1L) })
```
Swift:
```
scope.xs.contains(where: { x in (x > 1) })
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.10.action.entries.6:
```yaml
value: ${list.some(input.items, (x) => x.price > 100)}
```

### function list.flat_map
A system function of the expression language: its call form and its result. What it does: the lists the lambda body answers for each element, joined into one list.

#### Facts
A call the validator accepts: `${list.flat_map(list, (item) => [item])}` (where list: list), of type list<unknown>.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.flat_map(list: list, fn: (item) => … or (item, index) => …) → a list of the elements of the lambda body's list`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.flat_map (list.flat_map(xs, (x) => [x, x]))
DSL:
```
${list.flat_map(xs, (x) => [x, x])}
```
TypeScript:
```
scope.xs.flatMap((x: number) => [x, x])
```
Go:
```
func() []int64 {
	out := []int64{}
	for _, x := range scope.xs { out = append(out, []int64{x, x}...) }
	return out
}()
```
Python:
```
[y for x in scope.xs for y in [x, x]]
```
Kotlin:
```
scope.xs.flatMap({ x -> listOf<Long>(x, x) })
```
Swift:
```
scope.xs.flatMap({ x in ([x, x] as [Int64]) })
```

### function list.unique
A system function of the expression language: its call form and its result. What it does: a new list without repeated elements (deep equality), first occurrences kept.

#### Facts
A call the validator accepts: `${list.unique(list)}` (where list: list), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.unique(list: list) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.unique (list.unique(xs))
DSL:
```
${list.unique(xs)}
```
TypeScript:
```
[...new Set(scope.xs)]
```
Go:
```
runtime.ListUnique(scope.xs)
```
Runtime helpers: listUnique
Python:
```
list(dict.fromkeys(scope.xs))
```
Kotlin:
```
scope.xs.distinct()
```
Swift:
```
Runtime.listUnique(scope.xs)
```
Runtime helpers: deepEqual, listUnique

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.9:
```yaml
value: ${list.unique(list.concat(myList, myList))}
```

### function list.zip
A system function of the expression language: its call form and its result. What it does: a list of pairs `[a[i], b[i]]`, as long as the shorter list; its elements are untyped.

#### Facts
A call the validator accepts: `${list.zip(a, b)}` (where a: list, b: list), of type list.
Its result (list) goes on to: `list.len(list: list) → int`; `list.contains(list: list, element: any) → bool`; `list.concat(a: list, b: list) → a list of the first argument's elements and the added ones`; `list.prepend(list: list, element: any) → the type of the first argument`; `list.append(list: list, element: any) → the type of the first argument`; `list.slice(list: list, start: int, end: int) → the type of the first argument`; `list.reverse(list: list) → the type of the first argument`; `list.sort(list: list) → the type of the first argument`; `list.set(list: list, index: int, value: any) → a list of the first argument's elements and the set value`; `list.map(list: list, fn: (item) => … or (item, index) => …) → a list of the lambda body's type`; `list.filter(list: list, fn: (item) => … or (item, index) => …) → the type of the first argument`; `list.find(list: list, fn: (item) => … or (item, index) => …) → the list's element type, or null when nothing matches`; `list.find_index(list: list, fn: (item) => … or (item, index) => …) → int`; `list.every(list: list, fn: (item) => … or (item, index) => …) → bool`; `list.some(list: list, fn: (item) => … or (item, index) => …) → bool`; `list.flat_map(list: list, fn: (item) => … or (item, index) => …) → a list of the elements of the lambda body's list`; `list.unique(list: list) → the type of the first argument`; `list.reduce(list: list, fn: (item) => … or (item, index) => …, initial: any) → the lambda body's type`

#### Fields
`list.zip(a: list, b: list) → list`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.zip (list.zip(xs, ys))
DSL:
```
${list.zip(xs, ys)}
```
TypeScript:
```
Array.from({ length: Math.min(scope.xs.length, scope.ys.length) }, (_, i) => [scope.xs[i], scope.ys[i]])
```
Go:
```
runtime.ListZip(scope.xs, scope.ys)
```
Runtime helpers: listZip
Python:
```
list(zip(scope.xs, scope.ys))
```
Kotlin:
```
scope.xs.zip(scope.ys) { left, right -> listOf(left, right) }
```
Swift:
```
Runtime.listZip(scope.xs, scope.ys)
```
Runtime helpers: listZip

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.9.action.entries.10:
```yaml
value: ${list.zip(myList, ["a", "b", "c"])}
```

### function list.reduce
A system function of the expression language: its call form and its result. What it does: folds the list: the lambda takes `(accumulator, element)` and its body is the next accumulator, starting from `initial`; the result has the type of the body: `list.reduce(items, (sum, item) => sum + item.price, 0.0)`.

#### Facts
A call the validator accepts: `${list.reduce(list, (item) => item, initial)}` (where list: list, initial: string), of type string.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.reduce(list: list, fn: (item) => … or (item, index) => …, initial: any) → the lambda body's type`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.list.reduce (list.reduce(xs, (acc, x) => acc + x, 0))
DSL:
```
${list.reduce(xs, (acc, x) => acc + x, 0)}
```
TypeScript:
```
scope.xs.reduce((acc: number, x: number) => acc + x, 0)
```
Go:
```
func() int64 {
	var acc int64 = int64(0)
	for _, x := range scope.xs { acc = (acc + x) }
	return acc
}()
```
Python:
```
functools.reduce(lambda acc, x: (acc + x), scope.xs, 0)
```
Imports: functools
Kotlin:
```
scope.xs.fold(0L, { acc, x -> (acc + x) })
```
Swift:
```
scope.xs.reduce(0, { acc, x in (acc + x) })
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.10.action.entries.7:
```yaml
value: ${list.reduce(prices, (acc, x) => acc + x, 0)}
```

### function object.get
A system function of the expression language: its call form and its result. What it does: the value under a key: the field type on a model with a literal key, the value type of a typed map, unknown on a free-form object.

#### Facts
A call the validator accepts: `${object.get(object, key)}` (where object: object, key: string), of type unknown.
The object argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### Fields
`object.get(object: object, key: string) → the value type of the object (unknown on a free-form object)`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.get (object.get(counts, s))
DSL:
```
${object.get(counts, s)}
```
TypeScript:
```
scope.counts[scope.s]
```
Go:
```
runtime.AsMap(scope.counts)[scope.s]
```
Runtime helpers: asMap
Python:
```
cast(Any, scope.counts.get(scope.s))
```
Imports: typing: Any, cast
Kotlin:
```
scope.counts[scope.s]
```
Swift:
```
scope.counts[scope.s]
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.11.action.entries.0:
```yaml
value: ${object.get(myObject, "name")}
```

### function object.has
A system function of the expression language: its call form and its result. What it does: whether the object holds the key.

#### Facts
A call the validator accepts: `${object.has(object, key)}` (where object: object, key: string), of type bool.
The object argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### Fields
`object.has(object: object, key: string) → bool`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.has (object.has(counts, s))
DSL:
```
${object.has(counts, s)}
```
TypeScript:
```
(scope.s in scope.counts)
```
Go:
```
runtime.ObjectHas(runtime.AsMap(scope.counts), scope.s)
```
Runtime helpers: asMap, objectHas
Python:
```
(scope.s in scope.counts)
```
Kotlin:
```
scope.counts.containsKey(scope.s)
```
Swift:
```
(scope.counts.index(forKey: scope.s) != nil)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.11.action.entries.1:
```yaml
value: ${object.has(myObject, "name")}
```

### function object.keys
A system function of the expression language: its call form and its result. What it does: the keys, in ascending text order.

#### Facts
A call the validator accepts: `${object.keys(object)}` (where object: object), of type list<string>.
The object argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### Fields
`object.keys(object: object) → list<string>`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.keys (object.keys(counts))
DSL:
```
${object.keys(counts)}
```
TypeScript:
```
Object.keys(scope.counts).sort(runtime.textCompare)
```
Runtime helpers: textCompare
Go:
```
runtime.ObjectKeys(runtime.AsMap(scope.counts))
```
Runtime helpers: asMap, objectKeys
Python:
```
sorted(scope.counts.keys())
```
Kotlin:
```
scope.counts.keys.sortedWith(Runtime.textOrder())
```
Runtime helpers: textCompare
Swift:
```
scope.counts.keys.sorted(by: Runtime.textPrecedes)
```
Runtime helpers: textCompare

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/onboarding-service/4Pk-2mIZH8N-tXJup0Yrg.yaml at CacheAbTestByLanguages.steps.5.action.steps.0.action:
```yaml
in: ${object.keys(screens)}
```

### function object.values
A system function of the expression language: its call form and its result. What it does: the values, in the ascending order of their keys.

#### Facts
A call the validator accepts: `${object.values(object)}` (where object: object), of type list.
The object argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### Fields
`object.values(object: object) → a list of the value type of the object`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.values (object.values(counts))
DSL:
```
${object.values(counts)}
```
TypeScript:
```
(Object.entries(scope.counts).sort(([a], [b]) => runtime.textCompare(a, b)).map(([, v]) => v) as Array<number>)
```
Runtime helpers: textCompare
Go:
```
runtime.ObjectValues(scope.counts)
```
Runtime helpers: objectKeys, objectValues
Python:
```
[v for _, v in sorted(scope.counts.items(), key=lambda kv: kv[0])]
```
Kotlin:
```
scope.counts.toSortedMap(Runtime.textOrder()).values.toList()
```
Runtime helpers: textCompare
Swift:
```
scope.counts.sorted(by: { Runtime.textPrecedes($0.key, $1.key) }).map({ $0.value })
```
Runtime helpers: textCompare

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.11.action.entries.3:
```yaml
value: ${object.values(myObject)}
```

### function object.merge
A system function of the expression language: its call form and its result. What it does: a new object with the fields of `a` and those of `b`, `b` winning on a shared key.

#### Facts
A call the validator accepts: `${object.merge(a, b)}` (where a: object, b: object), of type object.
The a argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`
The b argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### Fields
`object.merge(a: object, b: object) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.merge (object.merge(counts, counts2))
DSL:
```
${object.merge(counts, counts2)}
```
TypeScript:
```
({ ...scope.counts, ...scope.counts2 })
```
Go:
```
runtime.ObjectMerge(scope.counts, scope.counts2)
```
Runtime helpers: objectMerge
Python:
```
{**scope.counts, **scope.counts2}
```
Kotlin:
```
(scope.counts + scope.counts2)
```
Swift:
```
({ var x: [String: Int64] = scope.counts; x.merge(scope.counts2) { _, new in new }; return x }())
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/LtmbSbx1FbWzOxX909__U.yaml at PublishWebOnboardingTxBody.steps.50.action.cases.0.steps.0.action.entries.0:
```yaml
value: ${object.merge(existingWebOnboarding, baseDoc)}
```

### function object.delete
A system function of the expression language: its call form and its result. What it does: a new object without the key; on a model only an optional field may be deleted.

#### Facts
A call the validator accepts: `${object.delete(object, key)}` (where object: object, key: string), of type object.
The object argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### Fields
`object.delete(object: object, key: string) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.delete (object.delete(counts, s))
DSL:
```
${object.delete(counts, s)}
```
TypeScript:
```
(Object.fromEntries(Object.entries(scope.counts).filter(([k]) => k !== scope.s)) as { [key: string]: number; })
```
Go:
```
runtime.ObjectDelete(scope.counts, scope.s)
```
Runtime helpers: objectDelete
Python:
```
{k: v for k, v in scope.counts.items() if k != scope.s}
```
Kotlin:
```
scope.counts.filter { it.key != scope.s }
```
Swift:
```
({ var x: [String: Int64] = scope.counts; x.removeValue(forKey: scope.s); return x }())
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.11.action.entries.5:
```yaml
value: ${object.delete(myObject, "age")}
```

### function object.set
A system function of the expression language: its call form and its result. What it does: a new object with the key set to the value, added when absent.

#### Facts
A call the validator accepts: `${object.set(object, key, value)}` (where object: object, key: string, value: string), of type object.
The object argument (object) comes from: `object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### Fields
`object.set(object: object, key: string, value: any) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.set (object.set(counts, s, i))
DSL:
```
${object.set(counts, s, i)}
```
TypeScript:
```
({ ...scope.counts, [scope.s]: scope.i })
```
Go:
```
runtime.MapSet(scope.counts, scope.s, scope.i)
```
Runtime helpers: mapSet
Python:
```
{**scope.counts, scope.s: scope.i}
```
Kotlin:
```
(scope.counts + (scope.s to scope.i))
```
Swift:
```
({ var x: [String: Int64] = scope.counts; x.updateValue(scope.i, forKey: scope.s); return x }())
```

##### C.13 Object Update via object.set
```
${object.set(user, "name", "John")}
```
— returns new object with the `name` key set; original unchanged

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.12.action.entries.2:
```yaml
value: ${object.set(address, "city", "Minsk")}
```

### function object.from_list
A system function of the expression language: its call form and its result. What it does: an object of the elements keyed by the text the lambda body answers for each: `object.from_list(users, (user) => user.id)`.

#### Facts
A call the validator accepts: `${object.from_list(list, (item) => item)}` (where list: list), of type object.
Its result (object) goes on to: `object.get(object: object, key: string) → the value type of the object (unknown on a free-form object)`; `object.has(object: object, key: string) → bool`; `object.keys(object: object) → list<string>`; `object.values(object: object) → a list of the value type of the object`; `object.merge(a: object, b: object) → the type of the first argument`; `object.delete(object: object, key: string) → the type of the first argument`; `object.set(object: object, key: string, value: any) → the type of the first argument`

#### Fields
`object.from_list(list: list, fn: (item) => … or (item, index) => …) → object`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.object.from_list (object.from_list(names, (n) => [n, text.len(n)]))
DSL:
```
${object.from_list(names, (n) => [n, text.len(n)])}
```
TypeScript:
```
Object.fromEntries(scope.names.map((n: string) => [[n, [...n].length], n]))
```
Go:
```
func() map[string]any {
	out := map[string]any{}
	for _, n := range scope.names { out[[]any{n, int64(utf8.RuneCountInString(n))}] = n }
	return out
}()
```
Imports: unicode/utf8
Python:
```
{[n, len(n)]: n for n in scope.names}
```
Kotlin:
```
scope.names.associateBy({ n -> listOf<Any?>(n, Runtime.textLen(n)) })
```
Runtime helpers: textLen
Swift:
```
Dictionary(scope.names.map { n in ([n, Int64(n.unicodeScalars.count)], n) }, uniquingKeysWith: { _, last in last })
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.11.action.entries.7:
```yaml
value: ${object.from_list(input.items, (x) => x.name)}
```

### function json.marshal
A system function of the expression language: its call form and its result. What it does: the value as JSON text.

#### Facts
A call the validator accepts: `${json.marshal(value)}` (where value: string), of type string.
Its result (string) goes on to: `json.unmarshal(value: string (must be typed)) → unknown`

#### Fields
`json.marshal(value: any) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.json.marshal (json.marshal(counts))
DSL:
```
${json.marshal(counts)}
```
TypeScript:
```
((x1: any): string => ("{" + Object.keys(x1)
  .sort(runtime.textCompare)
  .map((x2: string) => JSON.stringify(x2) + ":" + JSON.stringify(x1[x2]))
  .join(",") + "}"))(scope.counts)
```
Runtime helpers: textCompare
Go:
```
runtime.JsonMarshal(scope.counts)
```
Runtime helpers: jsonMarshal, logError
Python:
```
runtime.json_marshal(scope.counts)
```
Imports: runtime
Runtime helpers: formatTime, jsonMarshal, jsonWireFree, jsonWireInstant, jsonWireModel, logError, translateTimePattern
Kotlin:
```
Runtime.jsonMarshal {
    jsonElementOfAny(scope.counts).let { x1 ->
        x1.jsonObject.entries
            .sortedWith(compareBy(Runtime.textOrder()) { it.key })
            .joinToString(",", "{", "}") { (x2, x3) ->
                JsonPrimitive(x2).toString() + ":" + x3.toString()
            }
    }
}
```
Imports: kotlinx.serialization.json.JsonPrimitive; kotlinx.serialization.json.jsonObject
Runtime helpers: jsonMarshal, logError, textCompare
Swift:
```
((
    Runtime.jsonWire(scope.counts) as? [String: Any]
).map { x1 in
    "{" + x1.keys.sorted(by: Runtime.textPrecedes).map { x2 in
        Runtime.jsonStringText(x2) + ":" +
            ((x1[x2] as? NSNumber).map {
                String($0.int64Value)
            } ?? "null")
    }.joined(separator: ",") + "}"
} ?? "null")
```
Runtime helpers: jsonStringText, jsonWire, logError, textCompare

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/eIWsDrHmdOh7JAVRqX8TR.yaml at CancelPaypalSubscription.steps.2.action:
```yaml
body: ${json.marshal({})}
```

### function json.unmarshal
A system function of the expression language: its call form and its result. What it does: the value JSON text holds, untyped: give it its type where it lands (an assign entry with a type); text that is not JSON raises JSON_PARSE_FAILED.

#### Facts
A call the validator accepts: `${json.unmarshal(value)}` (where value: string), of type unknown.
The value argument (string) comes from: `json.marshal(value: any) → string`

#### Fields
`json.unmarshal(value: string (must be typed)) → unknown`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.json.unmarshal (json.unmarshal(s))
DSL:
```
${json.unmarshal(s)}
```
TypeScript:
```
runtime.jsonUnmarshal(scope.s)
```
Runtime helpers: jsonUnmarshal
Go:
```
x1 := runtime.JsonUnmarshal(scope.s)
x1
```
Runtime helpers: jsonUnmarshal
Python:
```
runtime.json_unmarshal(scope.s)
```
Imports: runtime
Runtime helpers: jsonUnmarshal
Kotlin:
```
Runtime.jsonUnmarshal(scope.s)
```
Runtime helpers: jsonUnmarshal
Swift:
```
(try Runtime.jsonUnmarshal(scope.s))
```
Runtime helpers: jsonUnmarshal

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/eIWsDrHmdOh7JAVRqX8TR.yaml at GetPaypalSubscriptionInfo.steps.3.action.entries.0:
```yaml
value: ${json.unmarshal(subResp.body)}
```

### function b64.encode
A system function of the expression language: its call form and its result. What it does: the UTF-8 bytes of the text in base64.

#### Facts
A call the validator accepts: `${b64.encode(value)}` (where value: string), of type string.
The value argument (string) comes from: `b64.decode(value: string) → string`
Its result (string) goes on to: `b64.decode(value: string) → string`

#### Fields
`b64.encode(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.b64.encode (b64.encode(s))
DSL:
```
${b64.encode(s)}
```
TypeScript:
```
runtime.b64Encode(scope.s)
```
Runtime helpers: b64Encode
Go:
```
runtime.B64Encode(scope.s)
```
Runtime helpers: b64Encode
Python:
```
runtime.b64_encode(scope.s)
```
Imports: runtime
Runtime helpers: b64Encode
Kotlin:
```
Runtime.b64Encode(scope.s)
```
Runtime helpers: b64Encode
Swift:
```
Runtime.b64Encode(scope.s)
```
Runtime helpers: b64Encode

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.14.action.entries.0:
```yaml
value: ${b64.encode(jsonStr)}
```

### function b64.decode
A system function of the expression language: its call form and its result. What it does: the text base64 encodes; text that is not base64 raises BASE64_DECODE_FAILED.

#### Facts
A call the validator accepts: `${b64.decode(value)}` (where value: string), of type string.
The value argument (string) comes from: `b64.encode(value: string) → string`
Its result (string) goes on to: `b64.encode(value: string) → string`

#### Fields
`b64.decode(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.b64.decode (b64.decode(s))
DSL:
```
${b64.decode(s)}
```
TypeScript:
```
runtime.b64Decode(scope.s)
```
Runtime helpers: b64Decode, bytesFromBase64, bytesToString
Go:
```
x1 := runtime.B64Decode(scope.s)
x1
```
Runtime helpers: b64Decode, bytesFromBase64, bytesToString
Python:
```
runtime.b64_decode(scope.s)
```
Imports: runtime
Runtime helpers: b64Decode, bytesFromBase64, bytesToString
Kotlin:
```
Runtime.b64Decode(scope.s)
```
Runtime helpers: b64Decode, bytesFromBase64, bytesToString
Swift:
```
(try Runtime.b64Decode(scope.s))
```
Runtime helpers: b64Decode, bytesFromBase64, bytesToString

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.14.action.entries.1:
```yaml
value: ${b64.decode(b64Encoded)}
```

### function url.encode
A system function of the expression language: its call form and its result. What it does: the text percent-encoded for a URL component.

#### Facts
A call the validator accepts: `${url.encode(value)}` (where value: string), of type string.
The value argument (string) comes from: `url.decode(value: string) → string`
Its result (string) goes on to: `url.decode(value: string) → string`

#### Fields
`url.encode(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.url.encode (url.encode(s))
DSL:
```
${url.encode(s)}
```
TypeScript:
```
runtime.urlEncode(scope.s)
```
Runtime helpers: urlEncode
Go:
```
runtime.UrlEncode(scope.s)
```
Runtime helpers: urlEncode
Python:
```
urllib.parse.quote(scope.s, safe="")
```
Imports: urllib.parse
Kotlin:
```
java.net.URLEncoder.encode(scope.s, "UTF-8").replace("+", "%20").replace("*", "%2A").replace("%7E", "~")
```
Swift:
```
Runtime.urlEncode(scope.s)
```
Runtime helpers: urlEncode

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.14.action.entries.2:
```yaml
value: ${url.encode(jsonStr)}
```

### function url.decode
A system function of the expression language: its call form and its result. What it does: the text percent-encoding holds; a broken escape raises URL_DECODE_FAILED.

#### Facts
A call the validator accepts: `${url.decode(value)}` (where value: string), of type string.
The value argument (string) comes from: `url.encode(value: string) → string`
Its result (string) goes on to: `url.encode(value: string) → string`

#### Fields
`url.decode(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.url.decode (url.decode(s))
DSL:
```
${url.decode(s)}
```
TypeScript:
```
runtime.urlDecode(scope.s)
```
Runtime helpers: bytesToString, urlDecode
Go:
```
x1 := runtime.UrlDecode(scope.s)
x1
```
Runtime helpers: bytesToString, urlDecode
Python:
```
runtime.url_decode(scope.s)
```
Imports: runtime
Runtime helpers: bytesToString, urlDecode
Kotlin:
```
Runtime.urlDecode(scope.s)
```
Runtime helpers: bytesToString, urlDecode
Swift:
```
(try Runtime.urlDecode(scope.s))
```
Runtime helpers: bytesToString, urlDecode

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.14.action.entries.3:
```yaml
value: ${url.decode(urlEncoded)}
```

### function time.now
A system function of the expression language: its call form and its result. What it does: the current moment as text on the ISO layout; in a `date` or `date-time` slot it lands as that instant. Prefer `time.timestamp()` for an instant.

#### Facts
A call the validator accepts: `${time.now()}`, of type string.
Its result (string) goes on to: `time.format(value: date | date-time, pattern: string (a time-pattern literal)) → string`; `time.parse(value: string, pattern: string (a time-pattern literal)) → int`; `time.to_date(value: date | date-time) → date`; `time.to_datetime(value: date | date-time) → date-time`; `time.to_millis(value: date | date-time) → int`; `time.add(value: date | date-time, duration: string (a duration literal)) → the type of the first argument`

#### Fields
`time.now() → string, which also fits a date or date-time slot`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.now (time.now())
DSL:
```
${time.now()}
```
TypeScript:
```
runtime.timeNow()
```
Runtime helpers: formatTime, timeNow, timeTimestamp, translateTimePattern
Go:
```
runtime.TimeNow()
```
Runtime helpers: timeNow, translateTimePattern
Python:
```
runtime.time_now()
```
Imports: runtime
Runtime helpers: formatTime, timeNow, timeTimestamp, translateTimePattern
Kotlin:
```
Runtime.timeNow()
```
Runtime helpers: formatTime, timeNow, timeTimestamp, translateTimePattern
Swift:
```
Runtime.timeNow()
```
Runtime helpers: timeNow, translateTimePattern

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/frontend/barista-console/YyFtsHw-bcH7qA7k0y7H1.yaml at ReadStationLoad.steps.2.action.branches.1.steps.0.action.entries.0:
```yaml
value: ${time.now()}
```

### function time.timestamp
A system function of the expression language: its call form and its result. What it does: the current moment as an instant (`date-time`), which a `date` slot also takes.

#### Facts
A call the validator accepts: `${time.timestamp()}`, of type date-time.
Its result (date-time) goes on to: `time.format(value: date | date-time, pattern: string (a time-pattern literal)) → string`; `time.to_date(value: date | date-time) → date`; `time.to_datetime(value: date | date-time) → date-time`; `time.to_millis(value: date | date-time) → int`; `time.add(value: date | date-time, duration: string (a duration literal)) → the type of the first argument`

#### Fields
`time.timestamp() → date-time, which also fits a date or date-time slot`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.timestamp (time.timestamp())
DSL:
```
${time.timestamp()}
```
TypeScript:
```
runtime.timeTimestamp()
```
Runtime helpers: timeTimestamp
Go:
```
runtime.TimeTimestamp()
```
Runtime helpers: timeTimestamp
Python:
```
runtime.time_timestamp()
```
Imports: runtime
Runtime helpers: timeTimestamp
Kotlin:
```
Runtime.timeTimestamp()
```
Runtime helpers: timeTimestamp
Swift:
```
Runtime.timeTimestamp()
```
Runtime helpers: timeTimestamp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.16.action.entries.1:
```yaml
value: ${time.timestamp()}
```

### function time.format
A system function of the expression language: its call form and its result. What it does: the instant as text on a time pattern, in UTC; the pattern is a literal of the pattern grammar below.

#### Facts
A call the validator accepts: `${time.format(value, "YYYY-MM-DD")}` (where value: date), of type string.
The value argument (date | date-time) comes from: `time.now() → string, which also fits a date or date-time slot`; `time.timestamp() → date-time, which also fits a date or date-time slot`; `time.from_millis(value: int) → date-time, which also fits a date or date-time slot`; `time.to_date(value: date | date-time) → date`; `time.to_datetime(value: date | date-time) → date-time`
Its result (string) goes on to: `time.parse(value: string, pattern: string (a time-pattern literal)) → int`

#### Fields
`time.format(value: date | date-time, pattern: string (a time-pattern literal)) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.format (time.format(at, "YYYY-MM-DD HH:mm"))
DSL:
```
${time.format(at, "YYYY-MM-DD HH:mm")}
```
TypeScript:
```
runtime.formatTime(scope.at, "YYYY-MM-DD HH:mm")
```
Runtime helpers: formatTime, translateTimePattern
Go:
```
runtime.FormatTime(scope.at, "YYYY-MM-DD HH:mm")
```
Runtime helpers: formatTime, translateTimePattern
Python:
```
runtime.format_time(scope.at, "YYYY-MM-DD HH:mm")
```
Imports: runtime
Runtime helpers: formatTime, translateTimePattern
Kotlin:
```
Runtime.formatTime(scope.at, "YYYY-MM-DD HH:mm")
```
Runtime helpers: formatTime, translateTimePattern
Swift:
```
Runtime.formatTime(scope.at, "YYYY-MM-DD HH:mm")
```
Runtime helpers: formatTime, translateTimePattern
##### fn.time.format (time.format(day, "YYYY-MM-DD"))
DSL:
```
${time.format(day, "YYYY-MM-DD")}
```
TypeScript:
```
runtime.formatTime(scope.day, "YYYY-MM-DD")
```
Runtime helpers: formatTime, translateTimePattern
Go:
```
runtime.FormatTime(time.Time(scope.day), "YYYY-MM-DD")
```
Imports: time
Runtime helpers: formatTime, translateTimePattern
Python:
```
runtime.format_time(scope.day, "YYYY-MM-DD")
```
Imports: runtime
Runtime helpers: formatTime, translateTimePattern
Kotlin:
```
Runtime.formatTime(scope.day, "YYYY-MM-DD")
```
Runtime helpers: formatTime, translateTimePattern
Swift:
```
Runtime.formatTime(scope.day, "YYYY-MM-DD")
```
Runtime helpers: formatTime, translateTimePattern

###### 4.4.10.2 The time-pattern dialect (`time.format`, `time.parse`)
The same, word for word, as under "Logic Expression Language — Formal Grammar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.16.action.entries.2:
```yaml
value: ${time.format(instant, "YYYY-MM-DD")}
```

### function time.parse
A system function of the expression language: its call form and its result. What it does: the epoch milliseconds of text read on a time pattern (UTC unless the pattern has `Z`); text that does not match raises TIME_PARSE_FAILED.

#### Facts
A call the validator accepts: `${time.parse(value, "YYYY-MM-DD")}` (where value: string), of type int.
The value argument (string) comes from: `time.now() → string, which also fits a date or date-time slot`; `time.format(value: date | date-time, pattern: string (a time-pattern literal)) → string`
Its result (int) goes on to: `time.from_millis(value: int) → date-time, which also fits a date or date-time slot`

#### Fields
`time.parse(value: string, pattern: string (a time-pattern literal)) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.parse (time.parse(s, "YYYY-MM-DD"))
DSL:
```
${time.parse(s, "YYYY-MM-DD")}
```
TypeScript:
```
runtime.parseTime(scope.s, "YYYY-MM-DD")
```
Runtime helpers: parseTime, translateTimePattern
Go:
```
x1 := runtime.ParseTime(scope.s, "YYYY-MM-DD")
x1
```
Runtime helpers: parseTime, translateTimeParsePattern, translateTimePattern
Python:
```
runtime.parse_time(scope.s, "YYYY-MM-DD")
```
Imports: runtime
Runtime helpers: parseTime, translateTimeParsePattern, translateTimePattern
Kotlin:
```
Runtime.parseTime(scope.s, "YYYY-MM-DD")
```
Runtime helpers: parseTime, translateTimePattern
Swift:
```
(try Runtime.parseTime(scope.s, "YYYY-MM-DD"))
```
Runtime helpers: parseTime, translateTimePattern

###### 4.4.10.2 The time-pattern dialect (`time.format`, `time.parse`)
The same, word for word, as under "Logic Expression Language — Formal Grammar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.16.action.entries.3:
```yaml
value: ${time.parse(now, "ISO")}
```

### function time.from_millis
A system function of the expression language: its call form and its result. What it does: the instant of a number of epoch milliseconds.

#### Facts
A call the validator accepts: `${time.from_millis(value)}` (where value: int), of type date-time.
The value argument (int) comes from: `time.parse(value: string, pattern: string (a time-pattern literal)) → int`; `time.to_millis(value: date | date-time) → int`
Its result (date-time) goes on to: `time.format(value: date | date-time, pattern: string (a time-pattern literal)) → string`; `time.to_date(value: date | date-time) → date`; `time.to_datetime(value: date | date-time) → date-time`; `time.to_millis(value: date | date-time) → int`; `time.add(value: date | date-time, duration: string (a duration literal)) → the type of the first argument`

#### Fields
`time.from_millis(value: int) → date-time, which also fits a date or date-time slot`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.from_millis (time.from_millis(i))
DSL:
```
${time.from_millis(i)}
```
TypeScript:
```
runtime.timeFromMillis(scope.i)
```
Runtime helpers: timeFromMillis
Go:
```
runtime.TimeFromMillis(scope.i)
```
Runtime helpers: timeFromMillis
Python:
```
runtime.time_from_millis(scope.i)
```
Imports: runtime
Runtime helpers: timeFromMillis
Kotlin:
```
Runtime.timeFromMillis(scope.i)
```
Runtime helpers: timeFromMillis
Swift:
```
Runtime.timeFromMillis(scope.i)
```
Runtime helpers: timeFromMillis

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/ni-MKyURF9jeflxdUtpVf.yaml at SendQuantityInvoice.steps.4.action:
```yaml
input: >-
  ${{ "clientId": env.PAYPAL_CLIENT_ID, "secretKey": env.PAYPAL_SECRET_KEY, "baseUrl": baseUrl,
  "projectId": input.projectId, "userEmail": caller.email, "iosCount": counts.iosCount, "webCount":
  counts.webCount, "startDate": time.format(time.from_millis(int(input.startPeriod)), "ISO"),
  "endDate": time.format(time.from_millis(int(input.endPeriod)), "ISO"), "subscriber":
  default(input.subscriber, {}) }}
```

### function time.to_date
A system function of the expression language: its call form and its result. What it does: the instant retyped as a `date`, the day it falls on; nothing changes at run time.

#### Facts
A call the validator accepts: `${time.to_date(value)}` (where value: date), of type date.
The value argument (date | date-time) comes from: `time.now() → string, which also fits a date or date-time slot`; `time.timestamp() → date-time, which also fits a date or date-time slot`; `time.from_millis(value: int) → date-time, which also fits a date or date-time slot`; `time.to_datetime(value: date | date-time) → date-time`
Its result (date) goes on to: `time.format(value: date | date-time, pattern: string (a time-pattern literal)) → string`; `time.to_datetime(value: date | date-time) → date-time`; `time.to_millis(value: date | date-time) → int`; `time.add(value: date | date-time, duration: string (a duration literal)) → the type of the first argument`

#### Fields
`time.to_date(value: date | date-time) → date`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.to_date (time.to_date(day))
DSL:
```
${time.to_date(day)}
```
TypeScript:
```
scope.day
```
Go:
```
time.Time(scope.day)
```
Imports: time
Python:
```
scope.day
```
Kotlin:
```
scope.day
```
Swift:
```
scope.day
```
##### fn.time.to_date (time.to_date(at))
DSL:
```
${time.to_date(at)}
```
TypeScript:
```
scope.at
```
Go:
```
scope.at
```
Python:
```
scope.at
```
Kotlin:
```
scope.at
```
Swift:
```
scope.at
```

### function time.to_datetime
A system function of the expression language: its call form and its result. What it does: the instant retyped as a `date-time`; nothing changes at run time.

#### Facts
A call the validator accepts: `${time.to_datetime(value)}` (where value: date), of type date-time.
The value argument (date | date-time) comes from: `time.now() → string, which also fits a date or date-time slot`; `time.timestamp() → date-time, which also fits a date or date-time slot`; `time.from_millis(value: int) → date-time, which also fits a date or date-time slot`; `time.to_date(value: date | date-time) → date`
Its result (date-time) goes on to: `time.format(value: date | date-time, pattern: string (a time-pattern literal)) → string`; `time.to_date(value: date | date-time) → date`; `time.to_millis(value: date | date-time) → int`; `time.add(value: date | date-time, duration: string (a duration literal)) → the type of the first argument`

#### Fields
`time.to_datetime(value: date | date-time) → date-time`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.to_datetime (time.to_datetime(day))
DSL:
```
${time.to_datetime(day)}
```
TypeScript:
```
scope.day
```
Go:
```
time.Time(scope.day)
```
Imports: time
Python:
```
scope.day
```
Kotlin:
```
scope.day
```
Swift:
```
scope.day
```
##### fn.time.to_datetime (time.to_datetime(at))
DSL:
```
${time.to_datetime(at)}
```
TypeScript:
```
scope.at
```
Go:
```
scope.at
```
Python:
```
scope.at
```
Kotlin:
```
scope.at
```
Swift:
```
scope.at
```

### function time.to_millis
A system function of the expression language: its call form and its result. What it does: the epoch milliseconds of the instant, for the difference of two moments.

#### Facts
A call the validator accepts: `${time.to_millis(value)}` (where value: date), of type int.
The value argument (date | date-time) comes from: `time.now() → string, which also fits a date or date-time slot`; `time.timestamp() → date-time, which also fits a date or date-time slot`; `time.from_millis(value: int) → date-time, which also fits a date or date-time slot`; `time.to_date(value: date | date-time) → date`; `time.to_datetime(value: date | date-time) → date-time`
Its result (int) goes on to: `time.from_millis(value: int) → date-time, which also fits a date or date-time slot`

#### Fields
`time.to_millis(value: date | date-time) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.to_millis (time.to_millis(day))
DSL:
```
${time.to_millis(day)}
```
TypeScript:
```
runtime.timeToMillis(scope.day)
```
Runtime helpers: timeToMillis
Go:
```
runtime.TimeToMillis(time.Time(scope.day))
```
Imports: time
Runtime helpers: timeToMillis
Python:
```
runtime.time_to_millis(scope.day)
```
Imports: runtime
Runtime helpers: timeToMillis
Kotlin:
```
Runtime.timeToMillis(scope.day)
```
Runtime helpers: timeToMillis
Swift:
```
Runtime.timeToMillis(scope.day)
```
Runtime helpers: timeToMillis
##### fn.time.to_millis (time.to_millis(at))
DSL:
```
${time.to_millis(at)}
```
TypeScript:
```
runtime.timeToMillis(scope.at)
```
Runtime helpers: timeToMillis
Go:
```
runtime.TimeToMillis(scope.at)
```
Runtime helpers: timeToMillis
Python:
```
runtime.time_to_millis(scope.at)
```
Imports: runtime
Runtime helpers: timeToMillis
Kotlin:
```
Runtime.timeToMillis(scope.at)
```
Runtime helpers: timeToMillis
Swift:
```
Runtime.timeToMillis(scope.at)
```
Runtime helpers: timeToMillis

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/b4HbYZwvgBT-dOY9qypF-.yaml at SetSubscriptionTxBody.steps.2.action.cases.0.steps.1.action.cases.1.steps.0.action.entries.0:
```yaml
value: ${time.to_millis(finishAt)}
```

### function time.add
A system function of the expression language: its call form and its result. What it does: the instant shifted by a duration literal of the duration grammar below, of the same format; a leading `-` subtracts: `time.add(input.createdAt, "-7d")`.

#### Facts
A call the validator accepts: `${time.add(value, "30m")}` (where value: date), of type date.
The value argument (date | date-time) comes from: `time.now() → string, which also fits a date or date-time slot`; `time.timestamp() → date-time, which also fits a date or date-time slot`; `time.from_millis(value: int) → date-time, which also fits a date or date-time slot`; `time.to_date(value: date | date-time) → date`; `time.to_datetime(value: date | date-time) → date-time`

#### Fields
`time.add(value: date | date-time, duration: string (a duration literal)) → the type of the first argument`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.time.add (time.add(at, "1h30m"))
DSL:
```
${time.add(at, "1h30m")}
```
TypeScript:
```
runtime.addDuration(scope.at, "1h30m")
```
Runtime helpers: addDuration, parseTimeDuration
Go:
```
x1 := runtime.AddDuration(scope.at, "1h30m")
x1
```
Runtime helpers: addDuration, parseTimeDuration
Python:
```
runtime.add_duration(scope.at, "1h30m")
```
Imports: runtime
Runtime helpers: addDuration, parseTimeDuration
Kotlin:
```
Runtime.addDuration(scope.at, "1h30m")
```
Runtime helpers: addDuration, parseTimeDuration
Swift:
```
(try Runtime.addDuration(scope.at, "1h30m"))
```
Runtime helpers: addDuration, parseTimeDuration
##### fn.time.add (time.add(day, "2d"))
DSL:
```
${time.add(day, "2d")}
```
TypeScript:
```
runtime.addDuration(scope.day, "2d")
```
Runtime helpers: addDuration, parseTimeDuration
Go:
```
x1 := runtime.AddDuration(time.Time(scope.day), "2d")
x1
```
Imports: time
Runtime helpers: addDuration, parseTimeDuration
Python:
```
runtime.add_duration(scope.day, "2d")
```
Imports: runtime
Runtime helpers: addDuration, parseTimeDuration
Kotlin:
```
Runtime.addDuration(scope.day, "2d")
```
Runtime helpers: addDuration, parseTimeDuration
Swift:
```
(try Runtime.addDuration(scope.day, "2d"))
```
Runtime helpers: addDuration, parseTimeDuration

###### 4.4.10.1 The duration dialect (`time.add`)
The same, word for word, as under "Logic Expression Language — Formal Grammar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.16.action.entries.4:
```yaml
value: ${time.add(instant, "1d")}
```

### function hash.md5
A system function of the expression language: its call form and its result. What it does: the MD5 digest of the UTF-8 text, as lowercase hex.

#### Facts
A call the validator accepts: `${hash.md5(value)}` (where value: string), of type string.
The value argument (string) comes from: `hash.sha256(value: string) → string`; `hash.hmac_sha256(value: string, key: string) → string`
Its result (string) goes on to: `hash.sha256(value: string) → string`; `hash.hmac_sha256(value: string, key: string) → string`

#### Fields
`hash.md5(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.hash.md5 (hash.md5(s))
DSL:
```
${hash.md5(s)}
```
TypeScript:
```
runtime.md5Hex(scope.s)
```
Runtime helpers: md5Hex
Go:
```
runtime.Md5Hex(scope.s)
```
Runtime helpers: md5Hex
Python:
```
runtime.md5_hex(scope.s)
```
Imports: runtime
Runtime helpers: md5Hex
Kotlin:
```
Runtime.md5Hex(scope.s)
```
Runtime helpers: md5Hex
Swift:
```
Runtime.md5Hex(scope.s)
```
Runtime helpers: md5Hex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.15.action.entries.0:
```yaml
value: ${hash.md5(jsonStr)}
```

### function hash.sha256
A system function of the expression language: its call form and its result. What it does: the SHA-256 digest of the UTF-8 text, as lowercase hex.

#### Facts
A call the validator accepts: `${hash.sha256(value)}` (where value: string), of type string.
The value argument (string) comes from: `hash.md5(value: string) → string`; `hash.hmac_sha256(value: string, key: string) → string`
Its result (string) goes on to: `hash.md5(value: string) → string`; `hash.hmac_sha256(value: string, key: string) → string`

#### Fields
`hash.sha256(value: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.hash.sha256 (hash.sha256(s))
DSL:
```
${hash.sha256(s)}
```
TypeScript:
```
runtime.sha256Hex(scope.s)
```
Runtime helpers: sha256Hex
Go:
```
runtime.Sha256Hex(scope.s)
```
Runtime helpers: sha256Hex
Python:
```
runtime.sha256_hex(scope.s)
```
Imports: runtime
Runtime helpers: sha256Hex
Kotlin:
```
Runtime.sha256Hex(scope.s)
```
Runtime helpers: sha256Hex
Swift:
```
Runtime.sha256Hex(scope.s)
```
Runtime helpers: sha256Hex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.15.action.entries.1:
```yaml
value: ${hash.sha256(jsonStr)}
```

### function hash.hmac_sha256
A system function of the expression language: its call form and its result. What it does: the HMAC-SHA256 of the text under the key, as lowercase hex.

#### Facts
A call the validator accepts: `${hash.hmac_sha256(value, key)}` (where value: string, key: string), of type string.
The value argument (string) comes from: `hash.md5(value: string) → string`; `hash.sha256(value: string) → string`
The key argument (string) comes from: `hash.md5(value: string) → string`; `hash.sha256(value: string) → string`
Its result (string) goes on to: `hash.md5(value: string) → string`; `hash.sha256(value: string) → string`

#### Fields
`hash.hmac_sha256(value: string, key: string) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.hash.hmac_sha256 (hash.hmac_sha256(s, s2))
DSL:
```
${hash.hmac_sha256(s, s2)}
```
TypeScript:
```
runtime.hmacSha256Hex(scope.s, scope.s2)
```
Runtime helpers: hmacSha256Hex, sha256Hex
Go:
```
runtime.HmacSha256Hex(scope.s, scope.s2)
```
Runtime helpers: hmacSha256Hex
Python:
```
runtime.hmac_sha256_hex(scope.s, scope.s2)
```
Imports: runtime
Runtime helpers: hmacSha256Hex
Kotlin:
```
Runtime.hmacSha256Hex(scope.s, scope.s2)
```
Runtime helpers: hmacSha256Hex
Swift:
```
Runtime.hmacSha256Hex(scope.s, scope.s2)
```
Runtime helpers: hmacSha256Hex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.15.action.entries.2:
```yaml
value: ${hash.hmac_sha256(jsonStr, input.secret)}
```

### function bytes.from_base64
A system function of the expression language: its call form and its result. What it does: the bytes base64 text encodes; bad base64 raises BASE64_DECODE_FAILED.

#### Facts
A call the validator accepts: `${bytes.from_base64(value)}` (where value: string), of type bytes.
The value argument (string) comes from: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`
Its result (bytes) goes on to: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`; `bytes.slice(value: bytes, start: int, end: int) → bytes`; `bytes.concat(a: bytes, b: bytes) → bytes`

#### Fields
`bytes.from_base64(value: string) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.from_base64 (bytes.from_base64(s))
DSL:
```
${bytes.from_base64(s)}
```
TypeScript:
```
runtime.bytesFromBase64(scope.s)
```
Runtime helpers: bytesFromBase64
Go:
```
x1 := runtime.BytesFromBase64(scope.s)
x1
```
Runtime helpers: bytesFromBase64
Python:
```
runtime.bytes_from_base64(scope.s)
```
Imports: runtime
Runtime helpers: bytesFromBase64
Kotlin:
```
Runtime.bytesFromBase64(scope.s)
```
Runtime helpers: bytesFromBase64
Swift:
```
(try Runtime.bytesFromBase64(scope.s))
```
Runtime helpers: bytesFromBase64

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.2:
```yaml
value: ${bytes.from_base64(encoded)}
```

### function bytes.to_base64
A system function of the expression language: its call form and its result. What it does: the bytes as base64 text.

#### Facts
A call the validator accepts: `${bytes.to_base64(value)}` (where value: bytes), of type string.
The value argument (bytes) comes from: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`; `bytes.slice(value: bytes, start: int, end: int) → bytes`; `bytes.concat(a: bytes, b: bytes) → bytes`
Its result (string) goes on to: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`

#### Fields
`bytes.to_base64(value: bytes) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.to_base64 (bytes.to_base64(raw))
DSL:
```
${bytes.to_base64(raw)}
```
TypeScript:
```
runtime.bytesToBase64(scope.raw)
```
Runtime helpers: bytesToBase64
Go:
```
runtime.BytesToBase64(scope.raw)
```
Runtime helpers: bytesToBase64
Python:
```
runtime.bytes_to_base64(scope.raw)
```
Imports: runtime
Runtime helpers: bytesToBase64
Kotlin:
```
Runtime.bytesToBase64(scope.raw)
```
Runtime helpers: bytesToBase64
Swift:
```
Runtime.bytesToBase64(scope.raw)
```
Runtime helpers: bytesToBase64

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.1:
```yaml
value: ${bytes.to_base64(rawBytes)}
```

### function bytes.from_hex
A system function of the expression language: its call form and its result. What it does: the bytes hex text encodes; bad hex raises HEX_DECODE_FAILED.

#### Facts
A call the validator accepts: `${bytes.from_hex(value)}` (where value: string), of type bytes.
The value argument (string) comes from: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`
Its result (bytes) goes on to: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`; `bytes.slice(value: bytes, start: int, end: int) → bytes`; `bytes.concat(a: bytes, b: bytes) → bytes`

#### Fields
`bytes.from_hex(value: string) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.from_hex (bytes.from_hex(s))
DSL:
```
${bytes.from_hex(s)}
```
TypeScript:
```
runtime.bytesFromHex(scope.s)
```
Runtime helpers: bytesFromHex
Go:
```
x1 := runtime.BytesFromHex(scope.s)
x1
```
Runtime helpers: bytesFromHex
Python:
```
runtime.bytes_from_hex(scope.s)
```
Imports: runtime
Runtime helpers: bytesFromHex
Kotlin:
```
Runtime.bytesFromHex(scope.s)
```
Runtime helpers: bytesFromHex
Swift:
```
(try Runtime.bytesFromHex(scope.s))
```
Runtime helpers: bytesFromHex

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.5:
```yaml
value: ${bytes.from_hex(hexEncoded)}
```

### function bytes.to_hex
A system function of the expression language: its call form and its result. What it does: the bytes as lowercase hex text.

#### Facts
A call the validator accepts: `${bytes.to_hex(value)}` (where value: bytes), of type string.
The value argument (bytes) comes from: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`; `bytes.slice(value: bytes, start: int, end: int) → bytes`; `bytes.concat(a: bytes, b: bytes) → bytes`
Its result (string) goes on to: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`

#### Fields
`bytes.to_hex(value: bytes) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.to_hex (bytes.to_hex(raw))
DSL:
```
${bytes.to_hex(raw)}
```
TypeScript:
```
runtime.bytesToHex(scope.raw)
```
Runtime helpers: bytesToHex
Go:
```
hex.EncodeToString(scope.raw)
```
Imports: encoding/hex
Python:
```
scope.raw.hex()
```
Kotlin:
```
scope.raw.joinToString("") { "%02x".format(it) }
```
Swift:
```
scope.raw.map { String(format: "%02x", $0) }.joined()
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.4:
```yaml
value: ${bytes.to_hex(rawBytes)}
```

### function bytes.from_string
A system function of the expression language: its call form and its result. What it does: the UTF-8 bytes of the text.

#### Facts
A call the validator accepts: `${bytes.from_string(value)}` (where value: string), of type bytes.
The value argument (string) comes from: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`
Its result (bytes) goes on to: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`; `bytes.slice(value: bytes, start: int, end: int) → bytes`; `bytes.concat(a: bytes, b: bytes) → bytes`

#### Fields
`bytes.from_string(value: string) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.from_string (bytes.from_string(s))
DSL:
```
${bytes.from_string(s)}
```
TypeScript:
```
new TextEncoder().encode(scope.s)
```
Go:
```
[]byte(scope.s)
```
Python:
```
scope.s.encode("utf-8")
```
Kotlin:
```
scope.s.toByteArray(Charsets.UTF_8)
```
Swift:
```
Data(scope.s.utf8)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.0:
```yaml
value: ${bytes.from_string("Hello, World!")}
```

### function bytes.to_string
A system function of the expression language: its call form and its result. What it does: the text UTF-8 bytes hold; bytes that are not UTF-8 raise UTF8_DECODE_FAILED.

#### Facts
A call the validator accepts: `${bytes.to_string(value)}` (where value: bytes), of type string.
The value argument (bytes) comes from: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`; `bytes.slice(value: bytes, start: int, end: int) → bytes`; `bytes.concat(a: bytes, b: bytes) → bytes`
Its result (string) goes on to: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`

#### Fields
`bytes.to_string(value: bytes) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.to_string (bytes.to_string(raw))
DSL:
```
${bytes.to_string(raw)}
```
TypeScript:
```
runtime.bytesToString(scope.raw)
```
Runtime helpers: bytesToString
Go:
```
x1 := runtime.BytesToString(scope.raw)
x1
```
Runtime helpers: bytesToString
Python:
```
runtime.bytes_to_string(scope.raw)
```
Imports: runtime
Runtime helpers: bytesToString
Kotlin:
```
Runtime.bytesToString(scope.raw)
```
Runtime helpers: bytesToString
Swift:
```
(try Runtime.bytesToString(scope.raw))
```
Runtime helpers: bytesToString

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.3:
```yaml
value: ${bytes.to_string(decoded)}
```

### function bytes.slice
A system function of the expression language: its call form and its result. What it does: the bytes from `start` included to `end` excluded, zero-based.

#### Facts
A call the validator accepts: `${bytes.slice(value, start, end)}` (where value: bytes, start: int, end: int), of type bytes.
The value argument (bytes) comes from: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`; `bytes.concat(a: bytes, b: bytes) → bytes`
Its result (bytes) goes on to: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`; `bytes.concat(a: bytes, b: bytes) → bytes`

#### Fields
`bytes.slice(value: bytes, start: int, end: int) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.slice (bytes.slice(raw, i, j))
DSL:
```
${bytes.slice(raw, i, j)}
```
TypeScript:
```
scope.raw.slice(scope.i, scope.j)
```
Go:
```
runtime.SliceList(scope.raw, scope.i, scope.j)
```
Runtime helpers: sliceList
Python:
```
scope.raw[scope.i:scope.j]
```
Kotlin:
```
scope.raw.drop(scope.i.toInt().coerceAtLeast(0)).take((scope.j.toInt() - scope.i.toInt()).coerceAtLeast(0)).toByteArray()
```
Swift:
```
Runtime.bytesSlice(scope.raw, scope.i, scope.j)
```
Runtime helpers: bytesSlice

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.7:
```yaml
value: ${bytes.slice(rawBytes, 0, 5)}
```

### function bytes.concat
A system function of the expression language: its call form and its result. What it does: the bytes of `a` then those of `b`.

#### Facts
A call the validator accepts: `${bytes.concat(a, b)}` (where a: bytes, b: bytes), of type bytes.
The a argument (bytes) comes from: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`; `bytes.slice(value: bytes, start: int, end: int) → bytes`
The b argument (bytes) comes from: `bytes.from_base64(value: string) → bytes`; `bytes.from_hex(value: string) → bytes`; `bytes.from_string(value: string) → bytes`; `bytes.slice(value: bytes, start: int, end: int) → bytes`
Its result (bytes) goes on to: `bytes.to_base64(value: bytes) → string`; `bytes.to_hex(value: bytes) → string`; `bytes.to_string(value: bytes) → string`; `bytes.slice(value: bytes, start: int, end: int) → bytes`

#### Fields
`bytes.concat(a: bytes, b: bytes) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.bytes.concat (bytes.concat(raw, raw2))
DSL:
```
${bytes.concat(raw, raw2)}
```
TypeScript:
```
new Uint8Array([...scope.raw, ...scope.raw2])
```
Go:
```
append(append([]byte{}, scope.raw...), scope.raw2...)
```
Python:
```
(scope.raw + scope.raw2)
```
Kotlin:
```
(scope.raw + scope.raw2)
```
Swift:
```
(scope.raw + scope.raw2)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.29.action.entries.8:
```yaml
value: ${bytes.concat(sliced, rawBytes)}
```

### function form.field
A system function of the expression language: its call form and its result. What it does: one multipart text part named `name`.

#### Facts
A call the validator accepts: `${form.field(name, value)}` (where name: string, value: string), of type bytes.

#### Fields
`form.field(name: string, value: string) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.form.field (form.field(s, s2))
DSL:
```
${form.field(s, s2)}
```
TypeScript:
```
runtime.formField(scope.s, scope.s2)
```
Runtime helpers: formField
Go:
```
runtime.FormField(scope.s, scope.s2)
```
Runtime helpers: formField
Python:
```
runtime.form_field(scope.s, scope.s2)
```
Imports: runtime
Runtime helpers: formField
Kotlin:
```
Runtime.formField(scope.s, scope.s2)
```
Swift:
```
Runtime.formField(scope.s, scope.s2)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.33.action.entries.2:
```yaml
value: ${form.build(boundary, [form.field("username", "john"), form.file("avatar", myFile)])}
```

### function form.file
A system function of the expression language: its call form and its result. What it does: one multipart file part named `name`, with the file name and its MIME type.

#### Facts
A call the validator accepts: `${form.file(name, value)}` (where name: string, value: file), of type bytes.

#### Fields
`form.file(name: string, value: file) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.form.file (form.file(s, doc))
DSL:
```
${form.file(s, doc)}
```
TypeScript:
```
(await runtime.formFile(scope.s, scope.doc))
```
Runtime helpers: formFile
Go:
```
primegraphcore.FormFile(scope.s, scope.doc)
```
Python:
```
runtime.form_file(scope.s, scope.doc)
```
Imports: runtime
Runtime helpers: formField, formFile
Kotlin:
```
Runtime.formFile(scope.s, scope.doc)
```
Runtime helpers: formFile
Swift:
```
Runtime.formFile(scope.s, scope.doc)
```
Runtime helpers: formField, formFile

#### Example (technical capability)
The same, word for word, as under "function form.field" above.

### function form.build
A system function of the expression language: its call form and its result. What it does: the whole multipart body of the parts joined by the boundary; send it with the header `Content-Type: multipart/form-data; boundary=<the same boundary>`.

#### Facts
A call the validator accepts: `${form.build(boundary, parts)}` (where boundary: string, parts: list<bytes>), of type bytes.

#### Fields
`form.build(boundary: string, parts: list<bytes>) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.form.build (form.build(s, parts))
DSL:
```
${form.build(s, parts)}
```
TypeScript:
```
runtime.formBuild(scope.s, scope.parts)
```
Runtime helpers: formBuild
Go:
```
runtime.FormBuild(scope.s, scope.parts)
```
Runtime helpers: formBuild
Python:
```
runtime.form_build(scope.s, scope.parts)
```
Imports: runtime
Runtime helpers: formBuild, formField
Kotlin:
```
Runtime.formBuild(scope.s, (scope.parts) as List<Runtime.FormPart>)
```
Runtime helpers: formBuild
Swift:
```
Runtime.formBuild(scope.s, (scope.parts as? [Runtime.FormPart]) ?? [])
```
Runtime helpers: formBuild, formField

#### Example (technical capability)
The same, word for word, as under "function form.field" above.

### function file.new
A system function of the expression language: its call form and its result. What it does: a file of the bytes with its name and MIME type.

#### Facts
A call the validator accepts: `${file.new(data, name, mime_type)}` (where data: bytes, name: string, mime_type: string), of type file.
The data argument (bytes) comes from: `file.data(file: file) → bytes`
The name argument (string) comes from: `file.name(file: file) → string`; `file.mime_type(file: file) → string`
The mime_type argument (string) comes from: `file.name(file: file) → string`; `file.mime_type(file: file) → string`
Its result (file) goes on to: `file.name(file: file) → string`; `file.mime_type(file: file) → string`; `file.size(file: file) → int`; `file.data(file: file) → bytes`

#### Fields
`file.new(data: bytes, name: string, mime_type: string) → file`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.file.new (file.new(raw, s, s2))
DSL:
```
${file.new(raw, s, s2)}
```
TypeScript:
```
new File([scope.raw as BlobPart], scope.s, { type: scope.s2 })
```
Go:
```
primegraphcore.File{Data: scope.raw, Name: scope.s, Type: scope.s2}
```
Runtime helpers: bytesEqual, fileEqual
Python:
```
runtime.File(name=scope.s, mime_type=scope.s2, data=scope.raw)
```
Runtime helpers: formField
Kotlin:
```
Runtime.File(name = scope.s, mimeType = scope.s2, data = scope.raw)
```
Swift:
```
Runtime.File(name: scope.s, mimeType: scope.s2, data: scope.raw)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.30.action.entries.0:
```yaml
value: ${file.new(rawBytes, "hello.txt", "text/plain")}
```

### function file.name
A system function of the expression language: its call form and its result. What it does: the file name.

#### Facts
A call the validator accepts: `${file.name(file)}` (where file: file), of type string.
The file argument (file) comes from: `file.new(data: bytes, name: string, mime_type: string) → file`

#### Fields
`file.name(file: file) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.file.name (file.name(doc))
DSL:
```
${file.name(doc)}
```
TypeScript:
```
scope.doc.name
```
Go:
```
scope.doc.Name
```
Runtime helpers: bytesEqual, fileEqual
Python:
```
scope.doc.name
```
Runtime helpers: formField
Kotlin:
```
scope.doc.name
```
Swift:
```
scope.doc.name
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.30.action.entries.1:
```yaml
value: ${file.name(myFile)}
```

### function file.mime_type
A system function of the expression language: its call form and its result. What it does: the MIME type.

#### Facts
A call the validator accepts: `${file.mime_type(file)}` (where file: file), of type string.
The file argument (file) comes from: `file.new(data: bytes, name: string, mime_type: string) → file`

#### Fields
`file.mime_type(file: file) → string`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.file.mime_type (file.mime_type(doc))
DSL:
```
${file.mime_type(doc)}
```
TypeScript:
```
scope.doc.type
```
Go:
```
scope.doc.Type
```
Runtime helpers: bytesEqual, fileEqual
Python:
```
scope.doc.mime_type
```
Runtime helpers: formField
Kotlin:
```
scope.doc.mimeType
```
Swift:
```
scope.doc.mimeType
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.30.action.entries.2:
```yaml
value: ${file.mime_type(myFile)}
```

### function file.size
A system function of the expression language: its call form and its result. What it does: the size in bytes.

#### Facts
A call the validator accepts: `${file.size(file)}` (where file: file), of type int.
The file argument (file) comes from: `file.new(data: bytes, name: string, mime_type: string) → file`

#### Fields
`file.size(file: file) → int`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.file.size (file.size(doc))
DSL:
```
${file.size(doc)}
```
TypeScript:
```
scope.doc.size
```
Go:
```
int64(len(scope.doc.Data))
```
Runtime helpers: bytesEqual, fileEqual
Python:
```
len(scope.doc.data)
```
Runtime helpers: formField
Kotlin:
```
scope.doc.data.size.toLong()
```
Swift:
```
Int64(scope.doc.data.count)
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.30.action.entries.3:
```yaml
value: ${file.size(myFile)}
```

### function file.data
A system function of the expression language: its call form and its result. What it does: the bytes of the file.

#### Facts
A call the validator accepts: `${file.data(file)}` (where file: file), of type bytes.
The file argument (file) comes from: `file.new(data: bytes, name: string, mime_type: string) → file`
Its result (bytes) goes on to: `file.new(data: bytes, name: string, mime_type: string) → file`

#### Fields
`file.data(file: file) → bytes`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.file.data (file.data(doc))
DSL:
```
${file.data(doc)}
```
TypeScript:
```
new Uint8Array(await scope.doc.arrayBuffer())
```
Go:
```
scope.doc.Data
```
Runtime helpers: bytesEqual, fileEqual
Python:
```
scope.doc.data
```
Runtime helpers: formField
Kotlin:
```
scope.doc.data
```
Swift:
```
scope.doc.data
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/api-gateway.yaml at DslSyntaxShowcase.steps.31.action:
```yaml
body: ${file.data(myFile)}
```

### function log.info
A system function of the expression language: its call form and its result. What it does: writes the message to the log at info level; answers nothing: a call step.

#### Facts
A call the validator accepts: `${log.info(message)}` (where message: string), of type void.

#### Fields
`log.info(message: string) → void`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.log.info (log.info(s))
DSL:
```
${log.info(s)}
```
TypeScript:
```
runtime.logInfo(scope.s)
```
Runtime helpers: logInfo
Go:
```
runtime.LogInfo(scope.s)
```
Runtime helpers: logInfo
Python:
```
runtime.log_info(scope.s)
```
Imports: runtime
Runtime helpers: logInfo
Kotlin:
```
Runtime.logInfo(scope.s)
```
Runtime helpers: logInfo
Swift:
```
Runtime.logInfo(scope.s)
```
Runtime helpers: logInfo

#### Rules the validators hold it to
- Refused with "System function 'log.info' expects input type string, got int": Arity or type mismatch on a system call. The `log` family takes ONE string: a number, an object or a model value is logged as `${json.marshal(value)}`, never passed bare.

### function log.warning
A system function of the expression language: its call form and its result. What it does: writes the message to the log at warning level; answers nothing: a call step.

#### Facts
A call the validator accepts: `${log.warning(message)}` (where message: string), of type void.

#### Fields
`log.warning(message: string) → void`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.log.warning (log.warning(s))
DSL:
```
${log.warning(s)}
```
TypeScript:
```
runtime.logWarning(scope.s)
```
Runtime helpers: logWarning
Go:
```
runtime.LogWarning(scope.s)
```
Runtime helpers: logWarning
Python:
```
runtime.log_warning(scope.s)
```
Imports: runtime
Runtime helpers: logWarning
Kotlin:
```
Runtime.logWarning(scope.s)
```
Runtime helpers: logWarning
Swift:
```
Runtime.logWarning(scope.s)
```
Runtime helpers: logWarning

### function log.error
A system function of the expression language: its call form and its result. What it does: writes the message to the log at error level; answers nothing: a call step.

#### Facts
A call the validator accepts: `${log.error(message)}` (where message: string), of type void.

#### Fields
`log.error(message: string) → void`

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### fn.log.error (log.error(s))
DSL:
```
${log.error(s)}
```
TypeScript:
```
runtime.logError(scope.s)
```
Runtime helpers: logError
Go:
```
runtime.LogError(scope.s)
```
Runtime helpers: logError
Python:
```
runtime.log_error(scope.s)
```
Imports: runtime
Runtime helpers: logError
Kotlin:
```
Runtime.logError(scope.s)
```
Runtime helpers: logError
Swift:
```
Runtime.logError(scope.s)
```
Runtime helpers: logError
