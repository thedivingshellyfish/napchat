---
title: Privacy
---

# Privacy

**In short: napchat runs in your browser and tracks nothing.** No cookies, no analytics, no ads, no external fonts or scripts.

The legally binding imprint and privacy notice for all jellyqda family projects is on the [jellyqda website](https://thedivingshellyfish.github.io/jellyqda/impressum/). This page explains what napchat itself does.

## What napchat saves – only on your device

napchat uses the browser's local storage (`localStorage`) for a few settings. They never leave your device.

| Key | What it is | Why |
| --- | --- | --- |
| `napchat.lang` | your language (en / de) | so the page speaks your language next time |
| `napchat.theme` | day or night look | so the look stays as you chose it |
| `napchat.motion` | animations on or paused | so the animations stay paused if you paused them |
| `napchat.moodText` | the cat's mood as text on or off | so the switch in the chat stays as you set it |
| `napchat.config` | your workshop setup from the creator (cards, settings, look, maybe a background picture) | so the setup is ready on this device |

You can delete these entries at any time in your browser settings (site data). Or use the **"Delete everything on this device"** button at the end of the [creator](#/creator) – important for shared workshop devices.

A setup you **share as a link** is packed into the part of the address after `#`. Browsers never send that part to a server. A background picture is not part of the link.

These entries are strictly necessary for functions you choose yourself. No consent banner is needed for them, and nobody can use them to track you.

### Only for this browser tab

Avatars and chats are kept in `sessionStorage`. Closing the tab deletes them.

| Key | What it is |
| --- | --- |
| `napchat.avatar.<n>` | the cat a group designed for card n |
| `napchat.chat.<n>` | the chat of card n |
| `napchat.step.<n>` | whether card n is at "avatar" or "chat" |
| `napchat.apikey` | the API key, if one was typed in – never exported |
| `napchat.meadow` | which cats moved to the meadow in the footer after the chat |

### Offline copy

So that napchat also runs in the workshop room without internet, the browser keeps a copy of napchat's files (page, texts, pictures – a "service worker" in `Cache Storage`). This only happens on https pages and on `localhost`. The copy holds **no chats, no setups and no API key**: chats with an AI always go straight to the AI. You can delete the copy in your browser settings (site data).

## Hosting

napchat is hosted on **GitHub Pages**. When you open the page, GitHub receives technical data such as your IP address – as with every website. napchat has no access to this data. Details: [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

**Even more private:** you can run napchat from a local copy without any internet connection (`python3 tools/serve.py`, see README).

## Chatting with an AI

**Whatever is typed in the chat goes to the AI you choose.** With copy & paste, that is the chat app you paste the bot instruction into.

- With a **local model** (e.g. Ollama on the workshop laptop) the chat stays in the room.
- With an **online provider** (e.g. Mistral AI) the chat goes to that company. Its privacy policy applies.
- napchat has **no server of its own**: the browser talks to the AI directly.
- The **API key** stays in the browser tab and is never put into exported files or links.
- Saved chats (Markdown) and avatars (SVG) are downloaded to your device – nothing is uploaded.

The page [Which AI?](#/page/ai-guide) lists privacy-friendly options, from strongest to weakest. In all methods everybody chats as a fictional character – **please never type real personal data.**
