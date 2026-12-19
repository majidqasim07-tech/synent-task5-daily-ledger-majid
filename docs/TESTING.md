# Manual test checklist

- [ ] Add a task using the button.
- [ ] Add a task using Enter.
- [ ] Submit whitespace only; no empty task should appear.
- [ ] Complete a task; its text should be struck through and counts updated.
- [ ] Switch between All, To do and Done.
- [ ] Delete one task.
- [ ] Clear completed tasks.
- [ ] Refresh the page; remaining tasks should still be present.
- [ ] Open the page at a narrow mobile width and use every control.
- [ ] Navigate controls using only the keyboard.

## Expected persistence
The app writes a JSON array to localStorage under `daily-ledger.tasks.v1`. It validates stored records before rendering and catches malformed JSON or storage errors.