# Functions

- `context.functions` lists every function you may call: `name`, `isCustom`, `isAsync`, and for many a `signature`
  (`name(param: type, …): returnType`) and a `description`. Never call a function that is not listed.
- Built-in functions (`isCustom: false`) include `age({birthdate})`, `today()`, `today(-7)`, `dateDiff(...)`,
  `iif(cond, a, b)`, `sum(...)`, `round(x, digits)`, `sumInArray({matrix}, 'column')` and more — check the list.
- Custom functions (`isCustom: true`) come from the application. Use the `signature` and `description` to pass the
  right arguments; if a custom function has neither, pass arguments the way the author describes, and say so in a
  short `reply` of kind `info`.
- `isAsync: true` functions return later (for example a server lookup). They work in conditions and expressions;
  do not nest them inside other function calls when a simpler form exists.
- Function names are case-sensitive as listed. Arguments that are question values use braces: `age({birthdate})`.
