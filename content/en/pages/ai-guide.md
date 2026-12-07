---
title: Which AI?
---

# Which AI? A privacy guide

In the [creator](#/creator) you choose how the bots talk. This page helps you decide – with privacy in mind.

**Two ways:** the **built-in chat** talks directly to a local model or a provider you choose in the creator (step 4 "AI and settings"). Or **copy & paste**: each group copies the bot instruction of its card into a chat app.

## From strongest to weakest privacy

napchat speaks the widely used "OpenAI-compatible" chat format (`/v1/chat/completions`). Most local programs and many EU providers understand it, so one connection fits all.

*Status: December 2026. Terms change – please check them yourself before a workshop.*

| Level | Option | Key needed? | What to know |
| --- | --- | --- | --- |
| 1 – strongest | **Local on the device** – Ollama, LM Studio, llama.cpp, Jan | no | Nothing leaves the device. Needs a fairly strong computer. |
| 2 | **Local in your network** – one laptop or school server with Ollama for all devices | no | The chat stays in the room. Run napchat from the same laptop (see below). |
| 3 | **Your institution's AI service** – e.g. academic services such as GWDG / KISSKI Chat AI in Germany | depends | Often under a data processing agreement with your institution. |
| 4 | **EU provider** – e.g. Mistral AI (France), Scaleway (France), IONOS (Germany), OVHcloud (France), Infomaniak (Switzerland) | yes | Check: no training on your data, data location, data processing agreement, how long data is kept. With Mistral, check the plan: free and paid plans may differ on training. |
| 5 | **US provider API** – e.g. OpenAI, Anthropic, Google | yes | API data is usually not used for training, but is processed in the USA. |
| 6 – weakest | **Copy & paste** into a free chat app | no | Zero setup, but chats may be stored and used for training. Only with fictional data. |

### Questions to ask any provider

- Is the data used to train models? Can I switch that off?
- Where is the data processed and stored – in the EU?
- How long are chats kept? Is "zero data retention" possible?
- Is there a data processing agreement (GDPR Art. 28)?
- Are there age limits for users?

### Handling the API key safely

- Create a **separate project key** with a **spending limit**, just for the workshop. Delete it afterwards.
- Type the key in once, in the creator (step 4 "AI and settings"). All chats on this device use it. It stays in this browser tab only and is never exported, linked or put into a QR code.
- Even better: the small **napchat proxy** (`tools/proxy.py`) on the facilitator's laptop keeps the key, so it never reaches the workshop devices. Then choose the AI "napchat proxy" in the creator. Guide: [Ollama in the school Wi-Fi](#/page/school-network).

## Local models: three things to know

1. **Mixed content:** a page on `https://` (GitHub Pages) may talk to `http://localhost`, but not to `http://192.168.…` in your network. Solution: run napchat itself on the laptop with `python3 tools/serve.py`. The devices then open `http://<laptop>:8000`, and page and model both use plain http.
2. **Browser permission (CORS):** Ollama must allow the page to talk to it. Start it with `OLLAMA_ORIGINS=*` (or the exact address of your napchat). LM Studio has a CORS switch in its server settings. Some browsers also ask for permission to reach devices in the local network.
3. **Model size:** small models (1–4 billion parameters) run on many laptops but are weaker in German. Test your bot instructions beforehand.

Step by step, to print: **[Ollama in the school Wi-Fi](#/page/school-network)**.

A model that runs **inside the browser** (WebLLM) needs no key and no server, but downloads 1–2 GB per device from an external server. We will look at this as an experiment later.
