---
format: https://specscore.org/idea-specification
status: Draft
---

# Idea: MY-BOT

<!--
  TEMPLATE FOR NEW BOT REPOSITORIES built from
  https://github.com/chatwright/bot-template.

  This Idea starts as Status: Draft on purpose — Draft is the one status
  that lints clean without promotion, so `specscore spec lint` passes 0
  violations the moment you clone this template, before you've written a
  single word of your own. Fill in every [bracketed] placeholder below,
  then move Status to Under Review / Approved as your own process
  dictates (see `specscore idea change-status` or the specstudio:idea
  skill). Delete this comment once you've filled the section it sits atop.
-->

**Status:** Draft
**Date:** [YYYY-MM-DD]
**Owner:** [your name or GitHub handle]
**Promotes To:** —
**Supersedes:** —
**Related Ideas:** —

## Problem Statement

<!--
  What real intent does this bot serve? Name the job someone has — not
  "build a bot," but the underlying thing a user is trying to get done in
  chat (e.g. "collect an RSVP without an app install," "answer a support
  question at 2am"). One or two sentences.
-->

[What problem does MY-BOT solve, and for whom?]

## Context

<!--
  Why does this need to exist as a Chatwright bot specifically? What
  constraints or prior art shape the approach — an existing recipe in
  chatwright/recipes this implements, a platform limitation, a decision
  in chatwright/chatwright this must honour?
-->

[Background, constraints, and any related chatwright/recipes Recipe or
Job this bot implements or solves.]

## Recommended Direction

<!--
  The shape of the solution: which platform(s) first, what the
  conversation's state machine looks like at a high level, what's shared
  in shared/logic.js vs. platform-specific in each adapter directory.
-->

- Platform-neutral conversation logic in `shared/logic.js` (pure
  functions); one adapter directory per platform (`telegram/` from the
  template; add more as needed).
- `CHATWRIGHT.md` declares one `bots[]` entry per platform; versions
  follow the tag-is-release rule.
- [Your bot's specific conversation shape, state, and platform plan.]

## Alternatives Considered

<!--
  What other approaches did you rule out, and why? Keep this honest and
  short — one bullet per alternative is usually enough.
-->

- **[Alternative approach]** — Rejected because [reason].

## MVP Scope

<!--
  The smallest version of this bot that is actually useful — not
  everything you can imagine, the first slice worth shipping.
-->

[What ships first.]

## Not Doing (and Why)

<!--
  What you're deliberately leaving out of scope, and the reasoning —
  this is what keeps the MVP small on purpose rather than by accident.
-->

- **[Out of scope thing]** — [why].

## Key Assumptions to Validate

| Tier | Assumption | How to validate |
|---|---|---|
| Must-be-true | [assumption] | [how you'll check] |
| Should-be-true | [assumption] | [how you'll check] |

## SpecScore Integration

<!--
  If this repository has (or will have) Feature specs under spec/features/,
  list them here once they exist. Leave "none yet" until you promote this
  Idea.
-->

- **Existing Features affected:** none yet.

## Open Questions

- [Anything still unresolved, or "None at this time."]

*This document follows the https://specscore.org/idea-specification*

---
*This document follows the https://specscore.org/idea-specification*
