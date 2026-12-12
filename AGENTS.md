# WolfCue agent instructions

These instructions apply to the entire repository. Run `git status` first.
Read and follow [CLAUDE.md](./CLAUDE.md) in full before making changes.
It is the source of truth for product constraints, verification and deployment.

## Working with multiple agents

Use multiple agents when independent work can finish faster or an independent
review would improve the result. Keep small or tightly coupled changes with
one agent.

- Give each agent a specific outcome, files it may edit and checks to run.
  For example, one agent can refine `apps/web` while another updates
  `apps/docs`. Keep overlapping reviews read-only.
- All agents must follow these instructions and preserve existing edits.
  Assign one owner for shared files and coordinate any change in scope.
- The lead agent reviews the combined diff, resolves conflicts and verifies
  the integrated result. Run the two base-path CI checks sequentially because
  they share build output and the Playwright server port.
- Report what passed, what remains unverified and any blockers. Delegation
  does not grant permission to push, deploy or change repository settings.
