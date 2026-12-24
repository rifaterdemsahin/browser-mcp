# browsermcp

**Live site:** https://browser-mcp-explained.fly.dev/  
**Source:** https://github.com/rifaterdemsahin/browsermcp

**Pages:** [Explainer](https://browser-mcp-explained.fly.dev/) · [Capabilities](https://browser-mcp-explained.fly.dev/capabilities.html) · [Connection](https://browser-mcp-explained.fly.dev/waiting.html) · [Use cases](https://browser-mcp-explained.fly.dev/usecases.html) · [In use](https://browser-mcp-explained.fly.dev/inuse.html) · [Real run](https://browser-mcp-explained.fly.dev/process.html) · [DeepSeek](https://browser-mcp-explained.fly.dev/deepseek.html)

**Links:** [Browser MCP](https://browsermcp.io) · [Chrome extension](https://chromewebstore.google.com/detail/browser-mcp-let-ai-use-yo/bjfgambnhccakkhmkepdoekmckoijdlc) · [Skool lesson](https://www.skool.com/delivery-pilot-8938/classroom/2ed69230?md=b1adf196b4734b97a92625d30c69889e) · [Fly.io app](https://fly.io/apps/browser-mcp-explained)

Setup notes for adding [Browser MCP](https://browsermcp.io) to Claude Code, plus the source of a one-page explainer about it.

## When and why to use Browser MCP

**Why:** Browser MCP is a bridge, not a model vendor. You keep your MCP client (Claude Code, Cursor, VS Code, Kilo, Windsurf) and any model, while the extension acts inside your real Chrome profile — with your cookies and sign-ins, on a local daemon at `127.0.0.1`, in tabs the AI claims, with a Stop button in the popup.

**When to use it:**

- The work lives in a browser you're already logged into: SaaS tools, dashboards, email, CRM, or a community/classroom page.
- The task is a repetitive sequence of reading, clicking, typing, uploading and saving — e.g. editing and saving a Skool lesson, filling forms, pulling numbers from a dashboard, checking a deploy.
- You want your own model or client, or human-in-the-loop approval instead of a vendor-locked side panel.

**When not to use it:**

- Untrusted pages or accounts you can't risk — the extension acts with your signed-in session.
- Headless, cloud, unattended or many parallel isolated browsers — use Browser Use, Playwright or a hosted agent.
- Anywhere a real API or CLI exists; prefer the deterministic route.

Full rationale with examples: [index.html — When and why to use Browser MCP](https://browser-mcp-explained.fly.dev/#when-and-why).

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

1. Install the [Browser MCP extension](https://chromewebstore.google.com/detail/bjfgambnhccakkhmkepdoekmckoijdlc) in Chrome.
2. Start a new Claude Code session so the browser tool loads.
3. Ask Claude to open a page. The first time, check that the six-digit code in the extension's popup matches the one Claude shows, click **Allow**, and ask again.

`✔ Connected` in step 2 of the setup means Claude Code can reach the server. It does not mean a browser is paired.

## Notes

- `@latest` lets `npx` pick up a new release when the server starts. To stay on one version, replace `latest` with a version number.
- The extension works in your real Chrome profile, with your sign-ins. Nothing limits which local files the agent can upload or overwrite, so only let it browse pages you trust.

## Remove it

```bash
claude mcp remove browsermcp -s user
```

## Website

| File | Purpose |
| --- | --- |
| `index.html` | Explains Browser MCP, when and why to use it, and compares it with other AI browser agents |
| `capabilities.html` | Lists what Browser MCP can do |
| `waiting.html` | ⏳ How to handle “Waiting for the Browser MCP server” |
| `usecases.html` | 💡 Use cases with prompts to copy |
| `inuse.html` | 👁️ How to watch it while it works |
| `process.html` | 📋 A recruiter reply run, compared with Claude in Chrome |
| `deepseek.html` | 🐋 How execution works and how to try DeepSeek |
| `images/` | 📸 Extension popup before and after connecting |
| `menu.js` | Menu shared by all pages |
| `styles.css` | Styles shared by all pages |
| `.kilo/skills/update-skool-lessons/SKILL.md` | Skill for editing Skool classroom lessons with Browser MCP |
| `Dockerfile` | Serves the site with nginx |
| `fly.toml` | Fly.io deployment settings (app `browser-mcp-explained`, region `lhr`) |

To deploy it:

```bash
fly deploy
```
