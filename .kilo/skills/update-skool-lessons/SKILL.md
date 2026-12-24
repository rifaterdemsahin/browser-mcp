---
name: update-skool-lessons
description: Use when asked to edit, update, elaborate, add an image to, or hit SAVE on a Skool classroom lesson page (skool.com/*/classroom/*) through Browser MCP. Covers connecting to the running browser session without opening a new tab, editing the TipTap/ProseMirror lesson body and title, uploading an image, placing it at the right paragraph, saving, and verifying the change.
---

# Update Skool classroom lessons with Browser MCP

Edit a Skool lesson in the user's real signed-in Chrome: change title/body text, add an image, and click **SAVE**.

## Rules

- Execute browser commands **strictly one at a time**. Wait for each result before issuing the next command. Do not batch several browser commands in one call.
- Do **not** open a new tab. Find the lesson in `tab list` and claim it with `tab select <tabId>`. Only use `goto` if the lesson is not open anywhere.
- Keep one MCP session alive for the whole edit. Tabs claimed by a session are released when that session closes, so a one-shot script per command loses the tab and the unsaved editor state.
- Never commit `~/.browsermcp/daemon.json` (it contains the daemon token) or other secrets.

## Prerequisites

The Browser MCP extension must be paired with the local daemon. If the extension popup says "Waiting for the Browser MCP server", start a local MCP server (`npx @browsermcp/mcp@latest`) from your MCP client; the extension connects on its own. First time, the extension shows a six-digit code — user clicks **Allow** in the popup after the code matches the one the AI app reports.

Because the `browser` MCP tool releases tabs at session end, run a persistent MCP client (a small Node process over the MCP stdio interface, exposing e.g. `POST http://127.0.0.1:3999/` with a browser command as the body). Send one HTTP request per browser command and await its response.

## Workflow

### 1. Claim the existing lesson tab (never open a new tab)

```
tab list
tab select <tabId>        # the tab whose URL is the lesson URL
snapshot -i
```

### 2. Open edit mode

On Skool classroom pages the edit pencil is the unlabeled icon-only button next to the lesson title, usually `.bvhTpI`, or click it from `snapshot -i`:

```
click .bvhTpI
wait 1200
snapshot -i
```

Confirm the editor opened: toolbar buttons `Heading 1`..`Blockquote`, `Image`, `Link`, `Add video`, title textbox, `CANCEL`, and `SAVE` (disabled until a change is made).

### 3. Inspect before changing

```
eval "() => { const el = document.querySelector('.ProseMirror'); return { title: document.querySelector('input[placeholder=Title]').value, len: el.innerText.length, htmlStart: el.innerHTML.slice(0,400), htmlEnd: el.innerHTML.slice(-400) }; }"
```

The body is TipTap/ProseMirror (`div.ProseMirror`). Read the existing text before replacing it so you don't accidentally wipe content.

### 4. Update text

`fill` replaces the whole editor body. In the quoted argument, JSON-style `\n` escapes become newlines and ProseMirror turns them into separate paragraphs. Escape `"` as `\"`.

```
fill .ProseMirror "🤖 Opening line\n\nFirst paragraph…\n\n• Bullet one\n• Bullet two"
wait 800
eval "() => document.querySelector('.ProseMirror').innerText.length"
```

For small edits in existing content, prefer clicking the target paragraph, moving the caret with `press` keys, and `type` instead of wiping and rewriting.

### 5. Add or move an image

Upload from a local file (absolute path; quote spaces):

```
upload getByRole('button', { name: 'Image' }) "/Users/<user>/Downloads/<image>.jpeg"
wait 2500
```

The image inserts at the current editor caret. To place it where it makes sense (e.g. after the "Quick start" steps, before the next heading):

1. Set the DOM selection at the end of the target paragraph with `eval` (also scroll it into view and focus `.ProseMirror`):

```
eval "() => { const el = document.querySelector('.ProseMirror'); const p = [...el.querySelectorAll('p')].find(p => p.textContent.startsWith('4. From there')); p.scrollIntoView({block:'center'}); el.focus(); const r = document.createRange(); r.selectNodeContents(p); r.collapse(false); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); return s.isCollapsed; }"
wait 400
```

2. Then run the `upload` command above. Selection is preserved in ProseMirror when the toolbar button is clicked.

To move an already-inserted image: `click ".ProseMirror img"` (quote targets containing spaces), `press Backspace`, set the new caret, and `upload` again. Verify:

```
eval "() => { const el = document.querySelector('.ProseMirror'); const kids = [...el.children]; const idx = kids.findIndex(k => k.querySelector && k.querySelector('img')); return { imgs: el.querySelectorAll('img').length, idx, prev: kids[idx-1]?.textContent?.slice(0,80), next: kids.slice(idx+1, idx+3).map(k => k.textContent.slice(0,50)), saveDisabled: [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'SAVE')?.disabled }; }"
```

Confirm the image is in the intended spot and `saveDisabled` is `false`. Skool stores uploads on its own CDN (assets.skool.com); wait until the `<img>` has a real `src` and `naturalWidth > 0`.

### 6. Save and verify

```
click getByRole('button', { name: 'SAVE' })
wait 3000
```

Then verify it persisted — either re-check in view mode (the editor toolbar and `SAVE` should be gone, `.ProseMirror` should still hold the content and image) or `reload`, `wait 3000`, and inspect `.ProseMirror` text length and `img` list again. Skool shows a "Page updated" toast on success.

## Pitfalls

- **SAVE stays disabled** until TipTap sees a change. Filling identical text or only focusing the editor won't enable it.
- **Duplicate-tab warning overlay** ("Duplicate tab detected…") may appear from another extension. It can cover parts of the page; use locators that are not underneath it.
- **Quote targets with spaces** in double quotes (`click ".ProseMirror img"`), otherwise the command parser splits them and errors.
- **Don't navigate/reload while in edit mode** — unsaved content is lost.
- **`fill .ProseMirror` replaces the entire body** — always read existing content first if it must be preserved.
- **Tabs are per-session** — closing the MCP session releases the claimed tab and loses the unsaved editor state; keep the persistent client alive until after SAVE and verification.
- **Images insert at the caret** — set the caret via the DOM Range snippet before uploading, not after.
