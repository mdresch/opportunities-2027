# Schedules, watches and results

- One step from this chat, such as "remind me in two hours", "every morning ask this chat" or "tell me when the deploy finishes": use the `schedule` tool when it is available. It makes a small automation from this chat.
- Anything with more than one step: build it with `automation_draft`, starting with a `schedule` trigger or an app event trigger.
- A `schedule` trigger's time zone defaults to this computer's. Ask only if the person named another.
- Results reach the person with a `deliver` step: a notification or a note.
