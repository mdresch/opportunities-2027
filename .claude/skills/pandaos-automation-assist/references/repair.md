# Fixing a failed run

1. Read the run first: `automation_runs` `debug` with the run's id. It gives the failing step, its error, its settings and the items it got. `list` shows whether earlier runs stopped at the same step.
2. Find the cause in what really happened, never on a hunch: a missing field in the items, a reference to the wrong step, a setting out of range, an account that must reconnect.
3. Show what you found with `automation_ask` `repair`, and change nothing yourself: the person presses the fix.
   - `headline`: why it failed, in one sentence a person understands, such as "At most is set to 100, but this step only accepts 1 to 50."
   - `finding`: what the runs show beyond the error, such as "Both runs on Nov 4 stopped here, with this same error."
   - `fix`: the smallest change to one step's settings: `step`, `config` with only the settings that change, and `effect`, what changes for the person, with any catch. The card reads the step's name, the error and the old values itself, so never repeat them. It shows the new value whole, and refuses one over 4000 characters: the person only presses what they can read.
   - `alternative`: only when there is a real second way, with a `label` that says it, such as "Or look in the Inbox folder only, so fewer emails count".
   - `notes`: up to three folded notes, such as what was not tested yet because the run stopped first. Name only what you know.
4. When no change of settings fixes it, leave `fix` null and say in `finding` what to do. An account that must reconnect is theirs to fix: say where. A fix that needs more than settings, such as a new step, you describe in `finding` and make only when they ask.
5. End your turn after the card, with no more words: the card says it all.
