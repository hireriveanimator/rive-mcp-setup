# Rive MCP setup for Claude Code and Cursor

Ready-made Rive MCP config for Claude Code and Cursor, a small Node script that checks the Rive desktop Editor's MCP server and lists its tools, and prompt templates for repetitive Rive work (view models, state machines, layouts). The Rive Editor runs the MCP server at `http://127.0.0.1:9791/mcp` while the desktop app is open.

This repo goes with my article: [Rive MCP: Connect the Rive Editor to Claude Code and Cursor](https://hireriveanimator.com/rive-mcp/)

## Files

- `.mcp.json`: the Rive MCP server for Claude Code (project scope)
- `.cursor/mcp.json`: the Rive MCP server for Cursor
- `scripts/check-rive-mcp.mjs`: runs the MCP handshake and prints every tool the Rive Editor offers (Node 18+, no dependencies)
- `prompts/PROMPTS.md`: prompt templates and tips
- `package.json`: `npm run check` runs the script

## Quick start

1. Install and open the [Rive desktop app](https://rive.app/downloads) (macOS or Windows) and open a file with an artboard.
2. Check the server:

   ```bash
   npm run check
   ```

3. Open this folder in Claude Code or Cursor. The Rive server is already configured. Or add it to any project in Claude Code:

   ```bash
   claude mcp add --transport http rive http://127.0.0.1:9791/mcp
   ```

4. In Cursor, open Settings → Tools & MCPs and turn the `rive` connection On.
5. Paste a prompt from `prompts/PROMPTS.md`.

Set `RIVE_MCP_URL` to check a different address.

## Gotchas

- Rive MCP only works in the desktop Editor for macOS and Windows, and only while the app is open.
- Claude Code needs `"type": "http"` in `.mcp.json`. An entry with a `url` but no `type` is skipped.
- Cursor's `mcp.json` has no `type` field.
- The AI edits the file that's open in the Editor. Open the right file and artboard first.
- Use hex colors (`#fff`). Color names like `red` are refused.
- Edits that would break runtimes are refused and undone by the Editor.

Docs: [Rive MCP Integration](https://rive.app/docs/editor/ai/mcp)

## Need a Rive animator?

I'm Maxim, a Rive animator and motion designer with 10+ years of experience and 100+ projects. I make interactive mascots, animated logos and icons, and UI animations, with a clean developer handoff: [hireriveanimator.com](https://hireriveanimator.com/)

## License

MIT
