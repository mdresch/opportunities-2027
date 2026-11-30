# Apps

- An app's steps are types named `<app>.<operation>`, such as `slack.post-message` or `gmail.search-emails`. Find them with `automation_step_types` `search` and the app's name.
- Every app step has an `account` field. Call `options` for it: one account, use it; none, leave it empty so setup asks the person to connect the app.
- For fields such as a channel, call `options` after the account is set. Use only a value it lists or the person named. Otherwise set a placeholder.
- An action step really does something in the app when it runs (`realEffect`). Say so when you explain it.
