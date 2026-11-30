# Loops and lists

- A Get step usually gives many items. A step after it runs once per item when it works item by item, such as an app action.
- To do several steps for each item, add a `for-each` step and put the steps inside it with `output: "each"`. Steps after the loop go on `output: "done"`.
- Code changes for many tickets: a `for-each` over groups of related tickets, with the `agent` (`code` `change`) and the `draft-pr` inside, gives one small pull request per group instead of one for the whole run.
- Several pull requests to review: a `for-each` over them, with an `agent` (`code` `read`, `from` the pull request's head) inside, gives each its own copy of its branch.
- `if` sends each item down `yes` or `no`; `switch` down one case. Add a step on a path with `output` set to that path's key. A path left empty on purpose is fine.
- `repeat-until` runs its inside again each round until its condition holds; give it a limit.
