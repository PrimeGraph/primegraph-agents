---
name: knowledge-every-function-of-the-expression-languag-0aa44615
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
##### fn.int (int(s))
DSL:
```
${int(s)}
```
Go:
```
runtime.ParseIntStr(scope.s)
```
Runtime helpers: parseIntStr
##### fn.int (int(i))
DSL:
```
${int(i)}
```
Go:
```
scope.i
```
##### fn.int (int(d))
DSL:
```
${int(d)}
```
Go:
```
x1 := runtime.IntFromDouble(scope.d)
x1
```
Runtime helpers: intFromDouble
##### fn.int (int(decimal.parse(s)))
DSL:
```
${int(decimal.parse(s))}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
runtime.ParseIntStr(x1)
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalPow10, parseIntStr
##### fn.int (int(flag))
DSL:
```
${int(flag)}
```
Go:
```
runtime.BoolToInt(scope.flag)
```
Runtime helpers: boolToInt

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
##### fn.double (double(s))
DSL:
```
${double(s)}
```
Go:
```
x1 := runtime.ParseFloatStr(scope.s)
x1
```
Runtime helpers: parseFloatStr
##### fn.double (double(i))
DSL:
```
${double(i)}
```
Go:
```
float64(scope.i)
```
##### fn.double (double(d))
DSL:
```
${double(d)}
```
Go:
```
scope.d
```
##### fn.double (double(decimal.parse(s)))
DSL:
```
${double(decimal.parse(s))}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.ParseFloatStr(x1)
x2
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalPow10, parseFloatStr
##### fn.double (double(flag))
DSL:
```
${double(flag)}
```
Go:
```
runtime.BoolToFloat(scope.flag)
```
Runtime helpers: boolToFloat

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
##### fn.string (string(i))
DSL:
```
${string(i)}
```
Go:
```
fmt.Sprintf("%v", scope.i)
```
Imports: fmt
##### fn.string (string(d))
DSL:
```
${string(d)}
```
Go:
```
fmt.Sprintf("%v", scope.d)
```
Imports: fmt
##### fn.string (string(flag))
DSL:
```
${string(flag)}
```
Go:
```
fmt.Sprintf("%v", scope.flag)
```
Imports: fmt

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
##### fn.bool (bool(s))
DSL:
```
${bool(s)}
```
Go:
```
(scope.s != "")
```
##### fn.bool (bool(i))
DSL:
```
${bool(i)}
```
Go:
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
##### fn.len (len(s))
DSL:
```
${len(s)}
```
Go:
```
int64(utf8.RuneCountInString(scope.s))
```
Imports: unicode/utf8
##### fn.len (len(xs))
DSL:
```
${len(xs)}
```
Go:
```
int64(len(scope.xs))
```
##### fn.len (len(counts))
DSL:
```
${len(counts)}
```
Go:
```
int64(len(scope.counts))
```
##### fn.len (len(raw))
DSL:
```
${len(raw)}
```
Go:
```
int64(len(scope.raw))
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
##### fn.type (type(s))
DSL:
```
${type(s)}
```
Go:
```
primegraphcore.TypeOf(scope.s)
```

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
##### fn.default (default(maybe, "none"))
DSL:
```
${default(maybe, "none")}
```
Go:
```
runtime.CoalescePtr(scope.maybe, "none")
```
Runtime helpers: coalescePtr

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
##### fn.range (range(i, j))
DSL:
```
${range(i, j)}
```
Go:
```
runtime.RangeInt(scope.i, scope.j)
```
Runtime helpers: rangeInt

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
##### fn.wait (wait(i))
DSL:
```
${wait(i)}
```
Go:
```
runtime.Wait(scope.i)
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
##### fn.math.abs (math.abs(i))
DSL:
```
${math.abs(i)}
```
Go:
```
runtime.AbsInt64(scope.i)
```
Runtime helpers: absInt64
##### fn.math.abs (math.abs(d))
DSL:
```
${math.abs(d)}
```
Go:
```
math.Abs(scope.d)
```
Imports: math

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
##### fn.math.min (math.min(i, j))
DSL:
```
${math.min(i, j)}
```
Go:
```
min(scope.i, scope.j)
```
##### fn.math.min (math.min(d, i))
DSL:
```
${math.min(d, i)}
```
Go:
```
math.Min(scope.d, float64(scope.i))
```
Imports: math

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
##### fn.math.max (math.max(i, j))
DSL:
```
${math.max(i, j)}
```
Go:
```
max(scope.i, scope.j)
```
##### fn.math.max (math.max(d, i))
DSL:
```
${math.max(d, i)}
```
Go:
```
math.Max(scope.d, float64(scope.i))
```
Imports: math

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
##### fn.math.floor (math.floor(d))
DSL:
```
${math.floor(d)}
```
Go:
```
x1 := runtime.MathFloor(scope.d)
x1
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
##### fn.math.ceil (math.ceil(d))
DSL:
```
${math.ceil(d)}
```
Go:
```
x1 := runtime.MathCeil(scope.d)
x1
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
##### fn.math.round (math.round(d))
DSL:
```
${math.round(d)}
```
Go:
```
x1 := runtime.MathRound(scope.d)
x1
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
##### fn.math.pow (math.pow(i, j))
DSL:
```
${math.pow(i, j)}
```
Go:
```
x1 := runtime.MathPow(float64(scope.i), float64(scope.j))
x1
```
Runtime helpers: mathPow
##### fn.math.pow (math.pow(d, i))
DSL:
```
${math.pow(d, i)}
```
Go:
```
x1 := runtime.MathPow(scope.d, float64(scope.i))
x1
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
##### fn.math.random (math.random())
DSL:
```
${math.random()}
```
Go:
```
rand.Float64()
```
Imports: math/rand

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
##### fn.math.random_int (math.random_int(i, j))
DSL:
```
${math.random_int(i, j)}
```
Go:
```
(int64(rand.Intn(int(scope.j-scope.i+1))) + scope.i)
```
Imports: math/rand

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
##### fn.math.sqrt (math.sqrt(d))
DSL:
```
${math.sqrt(d)}
```
Go:
```
x1 := runtime.MathSqrt(scope.d)
x1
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
##### fn.math.log (math.log(d))
DSL:
```
${math.log(d)}
```
Go:
```
x1 := runtime.MathLog(scope.d)
x1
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
##### fn.decimal.add (decimal.add(i, j))
DSL:
```
${decimal.add(i, j)}
```
Go:
```
x1 := runtime.DecimalAdd(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAdd, decimalAlign, decimalFormat, decimalParse, decimalPow10
##### fn.decimal.add (decimal.add(d, i))
DSL:
```
${decimal.add(d, i)}
```
Go:
```
x1 := runtime.DecimalAdd(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAdd, decimalAlign, decimalFormat, decimalParse, decimalPow10
##### fn.decimal.add (decimal.add(decimal.parse(s), i))
DSL:
```
${decimal.add(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalAdd(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAdd, decimalAlign, decimalFormat, decimalFromText, decimalParse, decimalPow10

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
##### fn.decimal.sub (decimal.sub(i, j))
DSL:
```
${decimal.sub(i, j)}
```
Go:
```
x1 := runtime.DecimalSub(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalFormat, decimalParse, decimalPow10, decimalSub
##### fn.decimal.sub (decimal.sub(d, i))
DSL:
```
${decimal.sub(d, i)}
```
Go:
```
x1 := runtime.DecimalSub(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalFormat, decimalParse, decimalPow10, decimalSub
##### fn.decimal.sub (decimal.sub(decimal.parse(s), i))
DSL:
```
${decimal.sub(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalSub(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalFormat, decimalFromText, decimalParse, decimalPow10, decimalSub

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
##### fn.decimal.mul (decimal.mul(i, j))
DSL:
```
${decimal.mul(i, j)}
```
Go:
```
x1 := runtime.DecimalMul(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalFormat, decimalMul, decimalParse, decimalPow10
##### fn.decimal.mul (decimal.mul(d, i))
DSL:
```
${decimal.mul(d, i)}
```
Go:
```
x1 := runtime.DecimalMul(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalFormat, decimalMul, decimalParse, decimalPow10
##### fn.decimal.mul (decimal.mul(decimal.parse(s), i))
DSL:
```
${decimal.mul(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalMul(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalFormat, decimalFromText, decimalMul, decimalParse, decimalPow10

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
##### fn.decimal.div (decimal.div(i, j))
DSL:
```
${decimal.div(i, j)}
```
Go:
```
x1 := runtime.DecimalDiv(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalParse, decimalPow10
##### fn.decimal.div (decimal.div(d, i))
DSL:
```
${decimal.div(d, i)}
```
Go:
```
x1 := runtime.DecimalDiv(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalParse, decimalPow10
##### fn.decimal.div (decimal.div(decimal.parse(s), i))
DSL:
```
${decimal.div(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalDiv(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalDiv, decimalDivRound, decimalFormat, decimalFromText, decimalParse, decimalPow10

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
##### fn.decimal.eq (decimal.eq(i, j))
DSL:
```
${decimal.eq(i, j)}
```
Go:
```
x1 := runtime.DecimalEq(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalEq, decimalParse, decimalPow10
##### fn.decimal.eq (decimal.eq(d, i))
DSL:
```
${decimal.eq(d, i)}
```
Go:
```
x1 := runtime.DecimalEq(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalEq, decimalParse, decimalPow10
##### fn.decimal.eq (decimal.eq(decimal.parse(s), i))
DSL:
```
${decimal.eq(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalEq(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalEq, decimalFormat, decimalFromText, decimalParse, decimalPow10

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
##### fn.decimal.gt (decimal.gt(i, j))
DSL:
```
${decimal.gt(i, j)}
```
Go:
```
x1 := runtime.DecimalGt(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGt, decimalParse, decimalPow10
##### fn.decimal.gt (decimal.gt(d, i))
DSL:
```
${decimal.gt(d, i)}
```
Go:
```
x1 := runtime.DecimalGt(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGt, decimalParse, decimalPow10
##### fn.decimal.gt (decimal.gt(decimal.parse(s), i))
DSL:
```
${decimal.gt(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalGt(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalFormat, decimalFromText, decimalGt, decimalParse, decimalPow10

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
##### fn.decimal.gte (decimal.gte(i, j))
DSL:
```
${decimal.gte(i, j)}
```
Go:
```
x1 := runtime.DecimalGte(strconv.FormatInt(scope.i, 10), strconv.FormatInt(scope.j, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGte, decimalParse, decimalPow10
##### fn.decimal.gte (decimal.gte(d, i))
DSL:
```
${decimal.gte(d, i)}
```
Go:
```
x1 := runtime.DecimalGte(strconv.FormatFloat(scope.d, 'g', -1, 64), strconv.FormatInt(scope.i, 10))
x1
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalGte, decimalParse, decimalPow10
##### fn.decimal.gte (decimal.gte(decimal.parse(s), i))
DSL:
```
${decimal.gte(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalGte(x1, strconv.FormatInt(scope.i, 10))
x2
```
Imports: strconv
Runtime helpers: decimalAlign, decimalCompare, decimalFormat, decimalFromText, decimalGte, decimalParse, decimalPow10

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
##### fn.decimal.round (decimal.round(i, j))
DSL:
```
${decimal.round(i, j)}
```
Go:
```
x1 := runtime.DecimalRound(strconv.FormatInt(scope.i, 10), scope.j)
x1
```
Imports: strconv
Runtime helpers: decimalDivRound, decimalFormat, decimalParse, decimalPow10, decimalRound
##### fn.decimal.round (decimal.round(d, i))
DSL:
```
${decimal.round(d, i)}
```
Go:
```
x1 := runtime.DecimalRound(strconv.FormatFloat(scope.d, 'g', -1, 64), scope.i)
x1
```
Imports: strconv
Runtime helpers: decimalDivRound, decimalFormat, decimalParse, decimalPow10, decimalRound
##### fn.decimal.round (decimal.round(decimal.parse(s), i))
DSL:
```
${decimal.round(decimal.parse(s), i)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x2 := runtime.DecimalRound(x1, scope.i)
x2
```
Runtime helpers: decimalDivRound, decimalFormat, decimalFromText, decimalParse, decimalPow10, decimalRound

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
##### fn.decimal.from_double (decimal.from_double(d))
DSL:
```
${decimal.from_double(d)}
```
Go:
```
strconv.FormatFloat(scope.d, 'g', -1, 64)
```
Imports: strconv

### function decimal.parse
A system function of the expression language: its call form and its result. What it does: the exact decimal written in text (`"12.50"`); text that is not a decimal number raises DECIMAL_PARSE_FAILED, never answers zero.

#### Facts
A call the validator accepts: `${decimal.parse(text)}` (where text: string), of type decimal.
Its result (decimal) goes on to: `decimal.add(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.sub(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.mul(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.div(a: int | double | decimal, b: int | double | decimal) → decimal`; `decimal.eq(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gt(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.gte(a: int | double | decimal, b: int | double | decimal) → bool`; `decimal.round(value: int | double | decimal, scale: int) → decimal`

#### Fields
`decimal.parse(text: string) → decimal`

#### What it compiles into
##### fn.decimal.parse (decimal.parse(s))
DSL:
```
${decimal.parse(s)}
```
Go:
```
x1 := runtime.DecimalFromText(scope.s)
x1
```
Runtime helpers: decimalFormat, decimalFromText, decimalParse, decimalPow10

### function text.upper
A system function of the expression language: its call form and its result. What it does: the text in upper case.

#### Facts
A call the validator accepts: `${text.upper(value)}` (where value: string), of type string.
The value argument (string) comes from: `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.join(list: list<string>, separator: string) → string`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`
Its result (string) goes on to: `text.lower(value: string) → string`; `text.trim(value: string) → string`; `text.len(value: string) → int`; `text.split(value: string, separator: string) → list<string>`; `text.starts_with(value: string, prefix: string) → bool`; `text.ends_with(value: string, suffix: string) → bool`; `text.contains(value: string, search: string) → bool`; `text.replace(value: string, search: string, replacement: string) → string`; `text.substring(value: string, start: int, end: int) → string`; `text.index_of(value: string, search: string) → int`; `text.match_regex(value: string, pattern: string) → bool`; `text.find_all_regex(value: string, pattern: string) → list<string>`; `text.replace_regex(value: string, pattern: string, replacement: string) → string`; `text.uuid(value?: string | uuid) → uuid`; `text.pad_start(value: string, length: int, char: string) → string`; `text.pad_end(value: string, length: int, char: string) → string`; `text.repeat(value: string, count: int) → string`; `text.capture_regex(value: string, pattern: string) → list<string>`; `text.split_regex(value: string, pattern: string) → list<string>`

#### Fields
`text.upper(value: string) → string`

#### What it compiles into
##### fn.text.upper (text.upper(s))
DSL:
```
${text.upper(s)}
```
Go:
```
strings.ToUpper(scope.s)
```
Imports: strings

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
##### fn.text.lower (text.lower(s))
DSL:
```
${text.lower(s)}
```
Go:
```
strings.ToLower(scope.s)
```
Imports: strings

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
##### fn.text.trim (text.trim(s))
DSL:
```
${text.trim(s)}
```
Go:
```
runtime.TextTrim(scope.s)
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
##### fn.text.len (text.len(s))
DSL:
```
${text.len(s)}
```
Go:
```
int64(utf8.RuneCountInString(scope.s))
```
Imports: unicode/utf8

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
##### fn.text.split (text.split(s, s2))
DSL:
```
${text.split(s, s2)}
```
Go:
```
strings.Split(scope.s, scope.s2)
```
Imports: strings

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
##### fn.text.join (text.join(names, ", "))
DSL:
```
${text.join(names, ", ")}
```
Go:
```
strings.Join(scope.names, ", ")
```
Imports: strings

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
##### fn.text.starts_with (text.starts_with(s, s2))
DSL:
```
${text.starts_with(s, s2)}
```
Go:
```
strings.HasPrefix(scope.s, scope.s2)
```
Imports: strings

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
##### fn.text.ends_with (text.ends_with(s, s2))
DSL:
```
${text.ends_with(s, s2)}
```
Go:
```
strings.HasSuffix(scope.s, scope.s2)
```
Imports: strings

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
##### fn.text.contains (text.contains(s, s2))
DSL:
```
${text.contains(s, s2)}
```
Go:
```
strings.Contains(scope.s, scope.s2)
```
Imports: strings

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
##### fn.text.replace (text.replace(s, s2, s2))
DSL:
```
${text.replace(s, s2, s2)}
```
Go:
```
strings.ReplaceAll(scope.s, scope.s2, scope.s2)
```
Imports: strings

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
##### fn.text.substring (text.substring(s, i, j))
DSL:
```
${text.substring(s, i, j)}
```
Go:
```
runtime.TextSubstring(scope.s, scope.i, scope.j)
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
##### fn.text.index_of (text.index_of(s, s2))
DSL:
```
${text.index_of(s, s2)}
```
Go:
```
runtime.TextIndexOf(scope.s, scope.s2)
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
##### fn.text.match_regex (text.match_regex(s, s2))
DSL:
```
${text.match_regex(s, s2)}
```
Go:
```
x1 := runtime.TextMatchRegex(scope.s, scope.s2)
x1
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
##### fn.text.find_all_regex (text.find_all_regex(s, s2))
DSL:
```
${text.find_all_regex(s, s2)}
```
Go:
```
x1 := runtime.TextFindAllRegex(scope.s, scope.s2)
x1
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
##### fn.text.replace_regex (text.replace_regex(s, s2, s2))
DSL:
```
${text.replace_regex(s, s2, s2)}
```
Go:
```
x1 := runtime.TextReplaceRegex(scope.s, scope.s2, scope.s2)
x1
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
##### fn.text.uuid (text.uuid())
DSL:
```
${text.uuid()}
```
Go:
```
runtime.TextUuid()
```
Runtime helpers: textUuid
##### fn.text.uuid (text.uuid(s))
DSL:
```
${text.uuid(s)}
```
Go:
```
x1 := runtime.ParseUUID(scope.s)
x1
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
##### fn.text.pad_start (text.pad_start(s, i, s2))
DSL:
```
${text.pad_start(s, i, s2)}
```
Go:
```
runtime.TextPadStart(scope.s, scope.i, scope.s2)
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
##### fn.text.pad_end (text.pad_end(s, i, s2))
DSL:
```
${text.pad_end(s, i, s2)}
```
Go:
```
runtime.TextPadEnd(scope.s, scope.i, scope.s2)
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
##### fn.text.repeat (text.repeat(s, i))
DSL:
```
${text.repeat(s, i)}
```
Go:
```
strings.Repeat(scope.s, int(scope.i))
```
Imports: strings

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
##### fn.text.capture_regex (text.capture_regex(s, s2))
DSL:
```
${text.capture_regex(s, s2)}
```
Go:
```
x1 := runtime.TextCaptureRegex(scope.s, scope.s2)
x1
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
##### fn.text.split_regex (text.split_regex(s, s2))
DSL:
```
${text.split_regex(s, s2)}
```
Go:
```
x1 := runtime.TextSplitRegex(scope.s, scope.s2)
x1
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
##### fn.list.len (list.len(xs))
DSL:
```
${list.len(xs)}
```
Go:
```
int64(len(scope.xs))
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
##### fn.list.contains (list.contains(xs, i))
DSL:
```
${list.contains(xs, i)}
```
Go:
```
slices.Contains(scope.xs, scope.i)
```
Imports: slices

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
##### fn.list.concat (list.concat(xs, ys))
DSL:
```
${list.concat(xs, ys)}
```
Go:
```
runtime.ListConcat(scope.xs, scope.ys)
```
Runtime helpers: listConcat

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
##### fn.list.prepend (list.prepend(xs, i))
DSL:
```
${list.prepend(xs, i)}
```
Go:
```
append([]int64{scope.i}, scope.xs...)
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
##### fn.list.append (list.append(xs, i))
DSL:
```
${list.append(xs, i)}
```
Go:
```
slices.Concat(scope.xs, []int64{scope.i})
```
Imports: slices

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
##### fn.list.slice (list.slice(xs, i, j))
DSL:
```
${list.slice(xs, i, j)}
```
Go:
```
runtime.SliceList(scope.xs, scope.i, scope.j)
```
Runtime helpers: sliceList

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
##### fn.list.reverse (list.reverse(xs))
DSL:
```
${list.reverse(xs)}
```
Go:
```
runtime.ListReverse(scope.xs)
```
Runtime helpers: listReverse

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
##### fn.list.sort (list.sort(xs))
DSL:
```
${list.sort(xs)}
```
Go:
```
runtime.ListSort(scope.xs)
```
Runtime helpers: listSort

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
##### fn.list.set (list.set(xs, 0, i))
DSL:
```
${list.set(xs, 0, i)}
```
Go:
```
runtime.ListSet(scope.xs, 0, scope.i)
```
Runtime helpers: listSet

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
##### fn.list.map (list.map(xs, (x) => x * 2))
DSL:
```
${list.map(xs, (x) => x * 2)}
```
Go:
```
func() []int64 {
	out := make([]int64, 0, len(scope.xs))
	for _, x := range scope.xs { out = append(out, (x * 2)) }
	return out
}()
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
##### fn.list.filter (list.filter(xs, (x) => x > 1))
DSL:
```
${list.filter(xs, (x) => x > 1)}
```
Go:
```
func() []int64 {
	out := []int64{}
	for _, x := range scope.xs { if x > 1 { out = append(out, x) } }
	return out
}()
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
##### fn.list.find (list.find(xs, (x) => x > 1))
DSL:
```
${list.find(xs, (x) => x > 1)}
```
Go:
```
func() int64 { for _, x := range scope.xs { if x > 1 { return x } }; var zero int64; return zero }()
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
##### fn.list.find_index (list.find_index(xs, (x) => x > 1))
DSL:
```
${list.find_index(xs, (x) => x > 1)}
```
Go:
```
int64(func() int { for i, x := range scope.xs { if x > 1 { return i } }; return -1 }())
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
##### fn.list.every (list.every(xs, (x) => x > 1))
DSL:
```
${list.every(xs, (x) => x > 1)}
```
Go:
```
func() bool { for _, x := range scope.xs { if !(x > 1) { return false } }; return true }()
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
##### fn.list.some (list.some(xs, (x) => x > 1))
DSL:
```
${list.some(xs, (x) => x > 1)}
```
Go:
```
func() bool { for _, x := range scope.xs { if x > 1 { return true } }; return false }()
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
##### fn.list.flat_map (list.flat_map(xs, (x) => [x, x]))
DSL:
```
${list.flat_map(xs, (x) => [x, x])}
```
Go:
```
func() []int64 {
	out := []int64{}
	for _, x := range scope.xs { out = append(out, []int64{x, x}...) }
	return out
}()
```

### function list.unique
A system function of the expression language: its call form and its result. What it does: a new list without repeated elements (deep equality), first occurrences kept.

#### Facts
A call the validator accepts: `${list.unique(list)}` (where list: list), of type list.
The list argument (list) comes from: `list.zip(a: list, b: list) → list`

#### Fields
`list.unique(list: list) → the type of the first argument`

#### What it compiles into
##### fn.list.unique (list.unique(xs))
DSL:
```
${list.unique(xs)}
```
Go:
```
runtime.ListUnique(scope.xs)
```
Runtime helpers: listUnique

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
##### fn.list.zip (list.zip(xs, ys))
DSL:
```
${list.zip(xs, ys)}
```
Go:
```
runtime.ListZip(scope.xs, scope.ys)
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
##### fn.list.reduce (list.reduce(xs, (acc, x) => acc + x, 0))
DSL:
```
${list.reduce(xs, (acc, x) => acc + x, 0)}
```
Go:
```
func() int64 {
	var acc int64 = int64(0)
	for _, x := range scope.xs { acc = (acc + x) }
	return acc
}()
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
##### fn.object.get (object.get(counts, s))
DSL:
```
${object.get(counts, s)}
```
Go:
```
runtime.AsMap(scope.counts)[scope.s]
```
Runtime helpers: asMap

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
##### fn.object.has (object.has(counts, s))
DSL:
```
${object.has(counts, s)}
```
Go:
```
runtime.ObjectHas(runtime.AsMap(scope.counts), scope.s)
```
Runtime helpers: asMap, objectHas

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
##### fn.object.keys (object.keys(counts))
DSL:
```
${object.keys(counts)}
```
Go:
```
runtime.ObjectKeys(runtime.AsMap(scope.counts))
```
Runtime helpers: asMap, objectKeys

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
##### fn.object.values (object.values(counts))
DSL:
```
${object.values(counts)}
```
Go:
```
runtime.ObjectValues(scope.counts)
```
Runtime helpers: objectKeys, objectValues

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
##### fn.object.merge (object.merge(counts, counts2))
DSL:
```
${object.merge(counts, counts2)}
```
Go:
```
runtime.ObjectMerge(scope.counts, scope.counts2)
```
Runtime helpers: objectMerge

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
##### fn.object.delete (object.delete(counts, s))
DSL:
```
${object.delete(counts, s)}
```
Go:
```
runtime.ObjectDelete(scope.counts, scope.s)
```
Runtime helpers: objectDelete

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
##### fn.object.set (object.set(counts, s, i))
DSL:
```
${object.set(counts, s, i)}
```
Go:
```
runtime.MapSet(scope.counts, scope.s, scope.i)
```
Runtime helpers: mapSet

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
##### fn.object.from_list (object.from_list(names, (n) => [n, text.len(n)]))
DSL:
```
${object.from_list(names, (n) => [n, text.len(n)])}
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
##### fn.json.marshal (json.marshal(counts))
DSL:
```
${json.marshal(counts)}
```
Go:
```
runtime.JsonMarshal(scope.counts)
```
Runtime helpers: jsonMarshal, logError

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
##### fn.json.unmarshal (json.unmarshal(s))
DSL:
```
${json.unmarshal(s)}
```
Go:
```
x1 := runtime.JsonUnmarshal(scope.s)
x1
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
##### fn.b64.encode (b64.encode(s))
DSL:
```
${b64.encode(s)}
```
Go:
```
runtime.B64Encode(scope.s)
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
##### fn.b64.decode (b64.decode(s))
DSL:
```
${b64.decode(s)}
```
Go:
```
x1 := runtime.B64Decode(scope.s)
x1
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
##### fn.url.encode (url.encode(s))
DSL:
```
${url.encode(s)}
```
Go:
```
runtime.UrlEncode(scope.s)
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
##### fn.url.decode (url.decode(s))
DSL:
```
${url.decode(s)}
```
Go:
```
x1 := runtime.UrlDecode(scope.s)
x1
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
##### fn.time.now (time.now())
DSL:
```
${time.now()}
```
Go:
```
runtime.TimeNow()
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
##### fn.time.timestamp (time.timestamp())
DSL:
```
${time.timestamp()}
```
Go:
```
runtime.TimeTimestamp()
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
##### fn.time.format (time.format(at, "YYYY-MM-DD HH:mm"))
DSL:
```
${time.format(at, "YYYY-MM-DD HH:mm")}
```
Go:
```
runtime.FormatTime(scope.at, "YYYY-MM-DD HH:mm")
```
Runtime helpers: formatTime, translateTimePattern
##### fn.time.format (time.format(day, "YYYY-MM-DD"))
DSL:
```
${time.format(day, "YYYY-MM-DD")}
```
Go:
```
runtime.FormatTime(time.Time(scope.day), "YYYY-MM-DD")
```
Imports: time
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
##### fn.time.parse (time.parse(s, "YYYY-MM-DD"))
DSL:
```
${time.parse(s, "YYYY-MM-DD")}
```
Go:
```
x1 := runtime.ParseTime(scope.s, "YYYY-MM-DD")
x1
```
Runtime helpers: parseTime, translateTimeParsePattern, translateTimePattern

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
##### fn.time.from_millis (time.from_millis(i))
DSL:
```
${time.from_millis(i)}
```
Go:
```
runtime.TimeFromMillis(scope.i)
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
##### fn.time.to_date (time.to_date(day))
DSL:
```
${time.to_date(day)}
```
Go:
```
time.Time(scope.day)
```
Imports: time
##### fn.time.to_date (time.to_date(at))
DSL:
```
${time.to_date(at)}
```
Go:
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
##### fn.time.to_datetime (time.to_datetime(day))
DSL:
```
${time.to_datetime(day)}
```
Go:
```
time.Time(scope.day)
```
Imports: time
##### fn.time.to_datetime (time.to_datetime(at))
DSL:
```
${time.to_datetime(at)}
```
Go:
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
##### fn.time.to_millis (time.to_millis(day))
DSL:
```
${time.to_millis(day)}
```
Go:
```
runtime.TimeToMillis(time.Time(scope.day))
```
Imports: time
Runtime helpers: timeToMillis
##### fn.time.to_millis (time.to_millis(at))
DSL:
```
${time.to_millis(at)}
```
Go:
```
runtime.TimeToMillis(scope.at)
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
##### fn.time.add (time.add(at, "1h30m"))
DSL:
```
${time.add(at, "1h30m")}
```
Go:
```
x1 := runtime.AddDuration(scope.at, "1h30m")
x1
```
Runtime helpers: addDuration, parseTimeDuration
##### fn.time.add (time.add(day, "2d"))
DSL:
```
${time.add(day, "2d")}
```
Go:
```
x1 := runtime.AddDuration(time.Time(scope.day), "2d")
x1
```
Imports: time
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
##### fn.hash.md5 (hash.md5(s))
DSL:
```
${hash.md5(s)}
```
Go:
```
runtime.Md5Hex(scope.s)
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
##### fn.hash.sha256 (hash.sha256(s))
DSL:
```
${hash.sha256(s)}
```
Go:
```
runtime.Sha256Hex(scope.s)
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
##### fn.hash.hmac_sha256 (hash.hmac_sha256(s, s2))
DSL:
```
${hash.hmac_sha256(s, s2)}
```
Go:
```
runtime.HmacSha256Hex(scope.s, scope.s2)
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
##### fn.bytes.from_base64 (bytes.from_base64(s))
DSL:
```
${bytes.from_base64(s)}
```
Go:
```
x1 := runtime.BytesFromBase64(scope.s)
x1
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
##### fn.bytes.to_base64 (bytes.to_base64(raw))
DSL:
```
${bytes.to_base64(raw)}
```
Go:
```
runtime.BytesToBase64(scope.raw)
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
##### fn.bytes.from_hex (bytes.from_hex(s))
DSL:
```
${bytes.from_hex(s)}
```
Go:
```
x1 := runtime.BytesFromHex(scope.s)
x1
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
##### fn.bytes.to_hex (bytes.to_hex(raw))
DSL:
```
${bytes.to_hex(raw)}
```
Go:
```
hex.EncodeToString(scope.raw)
```
Imports: encoding/hex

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
##### fn.bytes.from_string (bytes.from_string(s))
DSL:
```
${bytes.from_string(s)}
```
Go:
```
[]byte(scope.s)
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
##### fn.bytes.to_string (bytes.to_string(raw))
DSL:
```
${bytes.to_string(raw)}
```
Go:
```
x1 := runtime.BytesToString(scope.raw)
x1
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
##### fn.bytes.slice (bytes.slice(raw, i, j))
DSL:
```
${bytes.slice(raw, i, j)}
```
Go:
```
runtime.SliceList(scope.raw, scope.i, scope.j)
```
Runtime helpers: sliceList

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
##### fn.bytes.concat (bytes.concat(raw, raw2))
DSL:
```
${bytes.concat(raw, raw2)}
```
Go:
```
append(append([]byte{}, scope.raw...), scope.raw2...)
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
##### fn.form.field (form.field(s, s2))
DSL:
```
${form.field(s, s2)}
```
Go:
```
runtime.FormField(scope.s, scope.s2)
```
Runtime helpers: formField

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
##### fn.form.file (form.file(s, doc))
DSL:
```
${form.file(s, doc)}
```
Go:
```
primegraphcore.FormFile(scope.s, scope.doc)
```

#### Example (technical capability)
The same, word for word, as under "function form.field" above.

### function form.build
A system function of the expression language: its call form and its result. What it does: the whole multipart body of the parts joined by the boundary; send it with the header `Content-Type: multipart/form-data; boundary=<the same boundary>`.

#### Facts
A call the validator accepts: `${form.build(boundary, parts)}` (where boundary: string, parts: list<bytes>), of type bytes.

#### Fields
`form.build(boundary: string, parts: list<bytes>) → bytes`

#### What it compiles into
##### fn.form.build (form.build(s, parts))
DSL:
```
${form.build(s, parts)}
```
Go:
```
runtime.FormBuild(scope.s, scope.parts)
```
Runtime helpers: formBuild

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
##### fn.file.new (file.new(raw, s, s2))
DSL:
```
${file.new(raw, s, s2)}
```
Go:
```
primegraphcore.File{Data: scope.raw, Name: scope.s, Type: scope.s2}
```
Runtime helpers: bytesEqual, fileEqual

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
##### fn.file.name (file.name(doc))
DSL:
```
${file.name(doc)}
```
Go:
```
scope.doc.Name
```
Runtime helpers: bytesEqual, fileEqual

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
##### fn.file.mime_type (file.mime_type(doc))
DSL:
```
${file.mime_type(doc)}
```
Go:
```
scope.doc.Type
```
Runtime helpers: bytesEqual, fileEqual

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
##### fn.file.size (file.size(doc))
DSL:
```
${file.size(doc)}
```
Go:
```
int64(len(scope.doc.Data))
```
Runtime helpers: bytesEqual, fileEqual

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
##### fn.file.data (file.data(doc))
DSL:
```
${file.data(doc)}
```
Go:
```
scope.doc.Data
```
Runtime helpers: bytesEqual, fileEqual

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
##### fn.log.info (log.info(s))
DSL:
```
${log.info(s)}
```
Go:
```
runtime.LogInfo(scope.s)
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
##### fn.log.warning (log.warning(s))
DSL:
```
${log.warning(s)}
```
Go:
```
runtime.LogWarning(scope.s)
```
Runtime helpers: logWarning

### function log.error
A system function of the expression language: its call form and its result. What it does: writes the message to the log at error level; answers nothing: a call step.

#### Facts
A call the validator accepts: `${log.error(message)}` (where message: string), of type void.

#### Fields
`log.error(message: string) → void`

#### What it compiles into
##### fn.log.error (log.error(s))
DSL:
```
${log.error(s)}
```
Go:
```
runtime.LogError(scope.s)
```
Runtime helpers: logError

# Transports

The transport kinds this graph may hold: `http`.
