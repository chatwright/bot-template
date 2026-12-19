[![Try in Chatwright](https://chatwright.dev/badge.svg)](https://chatwright.dev/try/github/MY-GITHUB-USER/MY-BOT)

# MY-BOT

A [Chatwright](https://github.com/chatwright/chatwright) iframe bot, built
from **[chatwright/bot-template](https://github.com/chatwright/bot-template)**
— **no framework, no build step, no dependencies**. It implements the
[iframe bot protocol](https://github.com/chatwright/chatwright/blob/main/formats/bot-protocol/v1/README.md)
directly against `window.postMessage` and a `MessagePort`, the same way
[chatwright/greetbot](https://github.com/chatwright/greetbot) — the protocol's
reference implementation — does.

See **[CHATWRIGHT.md](CHATWRIGHT.md)** for the full repository manifest —
the file that lets Chatwright (the badge above, `chatwright.dev/try/...`,
and the [central registry](https://github.com/chatwright/recipes)) discover
this repository.

## Use this template

You clicked "Use this template" (or cloned this repository directly). Work
through this checklist before you consider the bot real:

- [ ] **Rename the placeholder tokens.** Two literal tokens appear
      throughout this repository — replace every occurrence:
      - `MY-BOT` → your bot's name (used as an id, so kebab-case is safest)
      - `MY-GITHUB-USER` → your GitHub username or org
      A quick way to find every occurrence:
      ```sh
      grep -rn 'MY-BOT\|MY-GITHUB-USER' --exclude-dir=.git .
      ```
- [ ] **Replace the conversation** in [`shared/logic.js`](shared/logic.js).
      The template ships a minimal echo-with-one-button conversation
      (`/start` → greeting + one button → click → edited reply) as a
      worked example of the pure-function "intent" shape — not something
      meant to ship as-is.
- [ ] **Fill in [`CHATWRIGHT.md`](CHATWRIGHT.md).** Every field has an
      inline comment explaining it. The placeholder values will not
      validate against the
      [manifest schema](https://github.com/chatwright/chatwright/blob/main/formats/chatwright-md/v1/schema.json)
      until you do this — that's expected, see the comment at the top of
      the file's body.
- [ ] **Enable GitHub Pages** for this repository: Settings → Pages →
      Source → "GitHub Actions". The included
      [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys
      the whole repository root on every push to `main` — no build step,
      it just publishes the static files as-is.
- [ ] **Tag `v0.1.0`** once `CHATWRIGHT.md`'s `version` says `0.1.0` — the
      manifest's `version` must match a git tag (tagging *is* releasing).
      ```sh
      git tag v0.1.0 && git push origin v0.1.0
      ```
- [ ] **Add the badge** to the top of this README (see the badge snippet
      below) — replace `MY-GITHUB-USER`/`MY-BOT` in the link the same way
      you did everywhere else.
- [ ] **Optionally register** in the
      [chatwright/recipes](https://github.com/chatwright/recipes) central
      registry ([`registry/README.md`](https://github.com/chatwright/recipes/blob/main/registry/README.md))
      and add the GitHub topic `chatwright-bot` to this repository for
      zero-friction discovery.

## What this template gives you

- **A working protocol adapter** — [`telegram/bot.js`](telegram/bot.js)
  performs the handshake and translates Telegram Update JSON to/from
  platform-neutral intents. Commented step-by-step against the protocol
  spec; copy its shape for a second platform adapter.
- **A landing page** ([`index.html`](index.html)) listing your platform
  adapters, and a **manual test harness**
  ([`harness.html`](harness.html)) that plays the host side of the
  protocol by hand, without the real Chatwright runtime.
- **A SpecScore-managed spec tree** ([`spec/`](spec/README.md)) — see
  *Spec-first* below.
- **GitHub Pages CI** ([`.github/workflows/pages.yml`](.github/workflows/pages.yml)),
  ready to deploy the moment you enable Pages.

## What it does

<!-- Replace this section once shared/logic.js has your real conversation. -->

Out of the box: `/start` sends `Hello from MY-BOT` with one `[Say hi]`
button; clicking it edits that same message to `Hi!`. That's the whole
template conversation — deliberately trivial, so the shape (pure functions
in, platform intents out) is the only thing you have to learn before you
replace it.

## Structure

Conversation logic lives once, independent of any platform or protocol; each
platform gets a thin adapter directory:

```
shared/logic.js     — platform-neutral conversation logic (pure functions,
                      no protocol/envelope/platform-API code at all)
telegram/           — the Telegram adapter: iframe bot-protocol handshake,
  bot.js              Telegram Update <-> shared/logic.js translation,
  index.html          Bot API calls (sendMessage / editMessageText)
harness.html        — a local manual test host (see CHATWRIGHT.md)
index.html           — landing page listing platform adapters
```

A future `whatsapp/`, `viber/`, or `slack/` adapter would follow the same
shape: translate its platform's native updates into calls into
`shared/logic.js`, and its returned intents back into that platform's own
API.

## Protocol

This bot implements the bot side of the
[Chatwright iframe bot protocol v1](https://github.com/chatwright/chatwright/blob/main/formats/bot-protocol/v1/README.md):
handshake with `window.parent`, then platform Update/call/result envelopes
exclusively over the `MessagePort` it receives. `telegram/bot.js` is
commented as a step-by-step reference implementation of that document.

The repository manifest format is documented in
[`chatwright-md/v1/README.md`](https://github.com/chatwright/chatwright/blob/main/formats/chatwright-md/v1/README.md) —
read it before filling in `CHATWRIGHT.md`.

## Running locally

No build step. Serve the repository root with any static file server, e.g.:

```sh
npx serve .
# or: python3 -m http.server
```

Then open `harness.html` in a browser — it loads `telegram/` in an iframe
and plays the host side of the protocol by hand.

## License

Apache-2.0 — see [LICENSE](LICENSE) and [NOTICE](NOTICE).

---

An independent open-source template for
[Chatwright](https://github.com/chatwright/chatwright), developed by
[Sneat.co](https://sneat.co).

## Spec-first

Chatwright is developed spec-first with [SpecScore](https://specscore.org/) —
product specs live in the [standard repository](https://github.com/chatwright/chatwright);
this repository's own specs live under [`spec/`](spec/README.md). This
template ships a lint-clean Draft [`spec/ideas/my-bot.md`](spec/ideas/my-bot.md)
one-pager for you to fill in as you scope your bot — `specscore spec lint`
passes 0 violations out of the box.
