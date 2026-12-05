# browser-mcp

Setup notes for adding [Browser MCP](https://browsermcp.io) to Claude Code, plus the source of a one-page explainer about it.

## What was done

Set up on macOS with Claude Code on 5 December 2026.

### 1. Add the server

```bash
claude mcp add --scope user browsermcp -- npx @browsermcp/mcp@latest
```

| Part | Meaning |
| --- | --- |
| `claude mcp add` | Registers an MCP server with Claude Code |
| `--scope user` | Makes it available in all your projects, not only the current one |
| `browsermcp` | The name of the server |
| `--` | Everything after this is the command that starts the server |
| `npx @browsermcp/mcp@latest` | Downloads and runs the Browser MCP server |

Output:

```text
Added stdio MCP server browsermcp with command: npx @browsermcp/mcp@latest to user config
```

The entry is saved in `~/.claude.json`.

### 2. Verify it

```bash
claude mcp get browsermcp
```

Output:

```text
browsermcp:
  Scope: User config (available in all your projects)
  Status: ✔ Connected
  Type: stdio
  Command: npx
  Args: @browsermcp/mcp@latest
```

## Next steps to use it

These steps happen in your browser and were not part of the setup above.

1. Install the [Browser MCP extension](https://chromewebstore.google.com/detail/browser-mcp-let-ai-use-yo/bjfgambnhccakkhmkepdoekmckoijdlc) in Chrome.
2. Open the tab you want the AI to control, click the extension icon and choose **Connect**.
3. Start a new Claude Code session so the browser tools load.

`✔ Connected` in step 2 of the setup means Claude Code can reach the server. It does not mean a browser tab is connected.

## Notes

- `@latest` lets `npx` pick up a new release when the server starts. To stay on one version, replace `latest` with a version number.
- The extension works in your real Chrome profile, with your sign-ins. Only connect tabs you are happy for the AI to control.

## Remove it

```bash
claude mcp remove browsermcp -s user
```

## Explainer page

| File | Purpose |
| --- | --- |
| `index.html` | Explains Browser MCP and compares it with other AI browser agents |
| `Dockerfile` | Serves the page with nginx |
| `fly.toml` | Fly.io deployment settings (app `browser-mcp-explained`, region `lhr`) |

To deploy it:

```bash
fly deploy
```
