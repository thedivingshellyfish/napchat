---
title: Ollama in the school Wi-Fi
---

# Ollama in the school Wi-Fi – one page to print

An AI model runs on **one laptop of the facilitator**. The groups' tablets chat with this laptop over the Wi-Fi. No chat leaves the room, nobody needs an API key.

## What you need

- A laptop with at least **8 GB of memory** (16 GB is better), Python 3 and [Ollama](https://ollama.com).
- A Wi-Fi in which the devices can reach each other. Many school and guest networks keep devices apart ("client isolation"). Then a small router of your own or the laptop's hotspot helps.
- napchat as a folder on the laptop (download it from GitHub).

## The day before (with internet)

1. Install Ollama and load a model, for example:
   `ollama pull llama3.2`
2. Test it quickly: `ollama run llama3.2` – ask a question, end with `/bye`.
3. Prepare the setup in the napchat creator and try the bot instructions with the model. Small models are weaker in languages other than English.

## In the workshop room (no internet)

1. **Open Ollama to the network.** Otherwise Ollama only listens to the laptop itself. In a terminal:
   - macOS / Linux: `OLLAMA_HOST=0.0.0.0 OLLAMA_ORIGINS=* ollama serve`
   - Windows (PowerShell): `$env:OLLAMA_HOST="0.0.0.0"; $env:OLLAMA_ORIGINS="*"; ollama serve`

   If Ollama already runs as an app in the background, quit the app first.
2. **Start napchat:** double-click the start file in the napchat folder, or `python3 tools/serve.py` – see [Download & run locally](#/page/local).
3. **The laptop's address:** the start window shows it under "Tablets in the same Wi-Fi", for example `http://192.168.0.23:8000`.
4. **In the creator, step 4:** napchat usually finds Ollama by itself – then just click **"Use Ollama"**. Otherwise by hand: AI "Ollama", address `http://192.168.0.23:11434/v1` (use your address), model `llama3.2`. If the hint says "only for itself", Ollama was started without `OLLAMA_HOST=0.0.0.0` (step 1).
5. **Tablets:** open `http://192.168.0.23:8000` in the browser and load the setup – by file, link or QR code.

## Why not via GitHub Pages?

A page on `https://` may not talk to a plain `http://` address in your own network ("mixed content"). That is why the tablets open napchat right from the laptop. Then page and model both use http, and everything stays in the room.

## No laptop server at all: the offline version

Open napchat once with internet at <https://thedivingshellyfish.github.io/napchat/>. The browser then keeps a copy, also as an app on the home screen if you like ("Install" or "Add to home screen"). Without internet, these keep working: methods, creator, avatar builder, evaluation and copy & paste. **The built-in chat needs an AI it can reach** – because of mixed content (see above), Ollama in the Wi-Fi only works if the tablets open napchat from the laptop.

## If something gets stuck

- **First:** in the creator, step 4, click **"Test the connection"**. napchat then says in plain words what is missing – and suggests the models Ollama has.
- **"The AI could not be reached":** is `ollama serve` running with `OLLAMA_HOST=0.0.0.0`? Is the address right? Does the laptop's firewall block ports 8000 and 11434?
- **Answers come, but slowly:** take a smaller model (for example `llama3.2:1b`) or let fewer groups chat at the same time. Answers appear word by word – so you see right away that something is coming.
- **Groups wait for each other:** depending on the version and the memory, Ollama answers only a few chats at the same time. With `OLLAMA_NUM_PARALLEL=4` before `ollama serve` (Windows: `$env:OLLAMA_NUM_PARALLEL="4"`) it writes for up to four groups at once – each answer then gets a little slower and needs more memory. With 8 GB, rather 2.
- **The browser asks about "devices on your local network":** allow it.

## With an EU provider instead of Ollama

If you use a model from a provider, the API key can stay on the laptop too – with the small **napchat proxy**:

1. In a terminal: `python3 tools/proxy.py https://api.mistral.ai/v1` – type the key in (hidden).
2. The proxy shows a **room code** and the full address, for example `http://192.168.0.23:8787/katze-7k3m/v1`.
3. In the creator, step 4: AI "napchat proxy", exactly this address, model for example `mistral-small-latest`. Address and room code travel with the setup (file, link, QR code) to the tablets.

Without the right room code the proxy does not answer – so other people in the Wi-Fi and other websites cannot chat on your key. To keep the same code after a restart (old QR codes keep working), start the proxy with `NAPCHAT_ROOM=katze-7k3m python3 tools/proxy.py …`.

The proxy passes on chats only – at most 10 per minute per device and 30 per minute in total, at most 20 connections at the same time, each answer at most about 600 tokens (a few paragraphs) – and nothing else. Every device in the same network can reach it; only the room code keeps others out. So use it only in the workshop network, not in a café or an open Wi-Fi. When you stop it (Ctrl+C), it says how many chats it passed on. Use a project key with a spending limit and delete it after the workshop. Here the chats leave the room – use made-up details only.
