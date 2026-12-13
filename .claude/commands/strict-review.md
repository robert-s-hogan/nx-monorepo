Review the current uncommitted diff as a strict senior engineer. Check it against CLAUDE.md. List, with file and line:
- anything added that wasn't needed (helpers, files, abstractions, dependencies)
- missing error or empty-state handling
- type shortcuts (any, !, ts-ignore, eslint-disable)
- changes outside the task's scope
- behavior not covered by a test
Don't fix anything yet. Rank the issues most serious first and wait.
