# Naming earlier results

- A field can name a result of a step above it: `{{key.field}}`, where `key` is the step's short name from the outline and `field` one of its `gives`.
- `{{key[*].field}}` reads the field of every item, one per line. `{{key[#]}}` is how many items there are. The `[*]` goes right after the key, never after the field, and no other spelling works: `{{key.field[all]}}` or `{{key[count]}}` is reported by the check and would otherwise go in as written.
- A step that acts once and names a field of a step that gives many reads only the first item. The check reports it as fixable: use `[*]`, or put the step in a `for-each`.
- A name of a step that was removed is fixable: point it at a step that is still there, or remove it.
