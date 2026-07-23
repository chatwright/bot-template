---
format: https://chatwright.dev/formats/chatwright-md/v1
# `id` is your bot's global identity — it is NEVER derived from the
# repository name (names are transferable and squattable; id is not).
# Pick something unique and kebab-case, e.g. "acme-rsvp-bot". Once you
# register in a central index, this is the id others reference.
id: MY-BOT
# The human-readable name shown in UIs.
name: MY-BOT
# `version` MUST match a git tag of this repository (v0.1.0 or 0.1.0) —
# tagging IS releasing (Terraform-style publishing). Bump this and tag a
# matching release every time you cut one.
version: 0.1.0
authors:
  # GitHub login anchors identity — swap for your own.
  - github: MY-GITHUB-USER
# One platform id per platform you've built an adapter for. Keep this in
# sync with the `bots[]` list below — one entry here per distinct platform,
# even if you have several `bots[]` entries per platform (e.g. staging).
platforms: [telegram]
bots:
  # `id` must be unique within this manifest (not globally) — it's how
  # `demos[].bot` below refers back to this entry.
  - id: telegram
    platform: telegram
    # transport: iframe | http — this template's telegram/ adapter is the
    # iframe kind: it performs the postMessage handshake documented in
    # https://github.com/chatwright/chatwright/blob/main/formats/bot-protocol/v1/README.md
    transport: iframe
    # Your GitHub Pages URL once the pages.yml workflow (see
    # .github/workflows/pages.yml) has deployed once. This is the exact
    # shape GitHub Pages publishes a project-page subpath at.
    url: https://MY-GITHUB-USER.github.io/MY-BOT/telegram/
    # Capability keys this bot exercises — informative for fidelity display,
    # never an access-control mechanism (decision 0011 in
    # chatwright/chatwright). Must match telegram/bot.js's CAPABILITIES
    # constant. Drop entries your bot doesn't use; add more as you build.
    capabilities:
      - messaging.buttons.inline
      - messaging.message.edit
# Optional: knowledge-graph references into chatwright/recipes — link your
# bot to a Recipe it realises, if one exists. Delete this whole key if you
# don't have one yet; it is NOT required for the manifest to be valid.
implements:
  - recipe: MY-RECIPE-ID
    platform: telegram
    tier: community # official | alternative | community
# Optional: the Job(s) your bot solves, by id, from chatwright/recipes'
# jobs/ collection. Delete if not applicable.
jobs: [MY-JOB-ID]
# Optional but recommended: name a demo so a host can offer a canonical
# "try this" path. `bot` must match a `bots[].id` above.
demos:
  - bot: telegram
    title: MY-BOT demo
---

# MY-BOT

<!--
  NOTE FOR TEMPLATE USERS: the placeholder values above (MY-BOT,
  MY-GITHUB-USER, MY-RECIPE-ID, MY-JOB-ID) will NOT validate against
  https://github.com/chatwright/chatwright/blob/main/formats/chatwright-md/v1/schema.json
  until you replace them with real values. That is expected — this file
  ships as a skeleton, not a working manifest. Fill it in as part of the
  "Use this template" checklist in README.md before you rely on the badge
  or register anywhere.
-->

The repository README explains what MY-BOT actually does — see
[README.md](README.md). This file is the machine-readable manifest that
lets Chatwright (the `Try in Chatwright` badge, `chatwright.dev/try/...`,
and the [central registry](https://github.com/chatwright/recipes)) discover
this repository. See the
[format spec](https://github.com/chatwright/chatwright/blob/main/formats/chatwright-md/v1/README.md)
for the full field-by-field contract.

## About

<!-- Replace with a real description of your bot's conversation once
     shared/logic.js has one. -->

## Running locally

No build step. Serve the repository root with any static file server, e.g.:

```sh
npx serve .
# or: python3 -m http.server
```

Then open `harness.html` in a browser — it loads `telegram/` in an iframe
and plays the host side of the protocol by hand.
