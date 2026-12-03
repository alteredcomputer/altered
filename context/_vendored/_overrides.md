Where rules conflict, these override vendored instructions:

- `./ultracite.md`:
    - `biome.jsonc` wins.
    - Use function declarations top-level, function expressions when scoped, and arrow functions for callbacks.
    - Single-line `if` bodies can optionally omit braces.
