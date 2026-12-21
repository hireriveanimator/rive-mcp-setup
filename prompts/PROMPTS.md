# Rive MCP prompt templates

Copy a prompt, change the names to match your file, and paste it into Claude Code or Cursor while the Rive desktop app is open with your file and an artboard.

## 1. Look before you edit

```text
List every artboard, state machine and view model in this file, with their names. Don't change anything yet.
```

## 2. The example from the Rive docs

```text
Create a State Machine about birds with 20 states and 2 layers
```

## 3. A view model for Data Binding

```text
Create a view model named Player with a string property playerName, a number property score and a boolean property isOnline. Don't change anything else in the file.
```

## 4. A state machine skeleton

```text
On the artboard Main, create a state machine named Mood with one layer and the states Idle, Happy and Sad. Add transitions from Idle to Happy and Sad and back to Idle. Leave the conditions empty, I'll set them later.
```

## Tips

- [ ] Start with the read-only prompt so the AI learns the names in your file.
- [ ] Ask for one change at a time and check it on the stage before the next one.
- [ ] Agree on view model and property names with your developer first: Data Binding finds them by name in code.
- [ ] Try big batch prompts on a copy of the file first.
- [ ] Use hex colors (`#fff`, `#1e88e5`). Color names like `red` are refused.
