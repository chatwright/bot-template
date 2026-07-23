// shared/logic.js — MY-BOT's platform-neutral conversation logic.
//
// THIS FILE IS THE WHOLE POINT OF THIS TEMPLATE. Everything else in this
// repository (telegram/, index.html, harness.html, CHATWRIGHT.md) exists to
// carry this file's conversation onto real platforms and to prove the
// protocol works. Replace the conversation below with your own — the SHAPE
// is what matters, not the greeting.
//
// This is the one piece of MY-BOT every platform adapter (telegram/ today;
// add whatsapp/, viber/, slack/, ... as you need them) drives. It knows the
// conversation's texts and its tiny state machine — and NOTHING about
// Telegram, iframes, postMessage, or the Chatwright envelope protocol. An
// adapter's whole job is: turn its platform's native updates into calls
// into this file, then turn this file's platform-neutral "intents" into its
// platform's native API calls. See telegram/bot.js for that half.
//
// No build step: this attaches a single `MyBot` global so any adapter page
// can load it with a plain <script src="../shared/logic.js"> tag. It also
// assigns `module.exports` so it can be `require()`d from Node (e.g. for a
// future adapter test) without a bundler.
//
// Rename the `MyBot` global (and this file, if you like) to match your
// bot's own name once you start replacing this conversation.

(function (global) {
  'use strict';

  // The one button this template offers, and the action id it carries.
  // Action ids are platform-neutral strings an adapter maps to its own
  // button-click payload shape (Telegram: callback_data).
  var SAY_HI_ACTION = 'say-hi';

  var GREETING_TEXT = 'Hello from MY-BOT';
  var SAY_HI_LABEL = 'Say hi';
  var HI_TEXT = 'Hi!';

  // ---------------------------------------------------------------------
  // The conversation, expressed as pure functions returning a platform-
  // neutral "intent" for the adapter to realise:
  //   {kind: "send", text, actions?: [{id, label}, ...]}
  //   {kind: "edit", text}
  // An adapter maps "send" to its platform's send-message call (with an
  // inline/native keyboard built from `actions` when present) and "edit" to
  // its platform's edit-message-in-place call, using whatever message
  // identifier its own transport gave it.
  //
  // This template's whole state machine is two steps: /start sends a
  // greeting with one button; clicking it edits that same message to "Hi!".
  // There is no per-chat state to track (nothing here depends on anything
  // said before) — a real bot's logic almost always will; see
  // greetbot's shared/greet.js (github.com/chatwright/greetbot) for a
  // worked example that tracks per-chat state via a small Map.
  // ---------------------------------------------------------------------

  // /start (or its platform equivalent): send the greeting with one button.
  function start() {
    return {
      kind: 'send',
      text: GREETING_TEXT,
      actions: [{ id: SAY_HI_ACTION, label: SAY_HI_LABEL }],
    };
  }

  // The button was clicked. Returns the "edit" intent that replaces the
  // greeting message with "Hi!", in place. Returns null if `actionId` isn't
  // this button — the adapter should then ignore the interaction entirely
  // (per protocol: fire-and-forget).
  function sayHi(actionId) {
    if (actionId !== SAY_HI_ACTION) return null;
    return { kind: 'edit', text: HI_TEXT };
  }

  var MyBot = {
    SAY_HI_ACTION: SAY_HI_ACTION,
    GREETING_TEXT: GREETING_TEXT,
    SAY_HI_LABEL: SAY_HI_LABEL,
    HI_TEXT: HI_TEXT,
    start: start,
    sayHi: sayHi,
  };

  global.MyBot = MyBot;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MyBot;
  }
})(typeof window !== 'undefined' ? window : globalThis);
