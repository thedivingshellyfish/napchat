---
title: Download & run locally
---

# napchat on your own computer

napchat also runs without internet on your laptop. Then everything stays in the room: the page, the setups and – with [Ollama](#/page/school-network) – even the AI. Tablets in the same Wi-Fi simply open napchat from the laptop.

## 1. Download

👉 **[Download napchat as a ZIP](https://github.com/thedivingshellyfish/napchat/releases/latest/download/napchat.zip)** – about 0.4 MB, the latest checked version. The footer shows which version is running.

Unpack the ZIP file (Windows: right-click → "Extract All"). You get the folder `napchat`. To update, simply download it again: setups and settings stay in the browser.

All versions with their changes: [releases on GitHub](https://github.com/thedivingshellyfish/napchat/releases). To try the very latest, not yet checked state: [development state as a ZIP](https://github.com/thedivingshellyfish/napchat/archive/refs/heads/main.zip) (folder `napchat-main`).

## 2. Python 3 (once)

napchat only needs Python 3 to serve the page. Nothing else to install.

- **Windows:** install it from [python.org](https://www.python.org/downloads/) and tick **"Add python.exe to PATH"**.
- **macOS:** at the first start, macOS asks whether to install the developer tools – choose "Install". Or get it from python.org.
- **Ubuntu, Pop!_OS and other Linux:** already there.

## 3. Start

In the folder `napchat`, double-click:

| System | File | The first time |
| --- | --- | --- |
| Windows | `start-napchat-windows.bat` | "Windows protected your PC" → "More info" → "Run anyway". If the firewall asks: allow for **private networks**. |
| macOS | `start-napchat-mac.command` | Right-click → "Open" → "Open". If that does not work: System Settings → Privacy & Security → "Open Anyway". If macOS asks about incoming connections: "Allow". |
| Ubuntu / Pop!_OS | `start-napchat-linux.sh` | Right-click → "Run as a Program". |

A window shows the addresses, and the browser opens napchat. **Keep the window open** while you use napchat. Closing it stops napchat.

Or in a terminal, in the folder `napchat` (Windows: `py` instead of `python3`):

```text
python3 tools/serve.py --open
```

## 4. The addresses

**On the laptop itself:**

```text
http://localhost:8000
```

**On the tablets:** the address the start window shows under "Tablets in the same Wi-Fi", for example `http://192.168.0.23:8000`. Easiest: use the setup link or QR code from the creator – when napchat runs on the laptop, they contain this Wi-Fi address by themselves.

### localhost or 127.0.0.1?

- Both mean "this computer" – the same on Windows, macOS and Linux. napchat listens on both.
- **But:** the browser keeps setups and settings separately for each address. `localhost:8000`, `127.0.0.1:8000` and `localhost:8001` are three different places to it. On one device, **always use the same address** – best `http://localhost:8000`.
- **Never `localhost` on tablets:** there it means the tablet itself. Tablets need the laptop's Wi-Fi address.
- The Wi-Fi address can change on another day or in another Wi-Fi. The start window always shows the current one.
- Setups from <https://thedivingshellyfish.github.io/napchat/> are not there locally by themselves (another address): export them as a file in the creator there, import them locally.

## If something is stuck

- **"Port 8000 is busy":** napchat is already running (another window) – or another program uses the port. Then use `python3 tools/serve.py 8001` and `http://localhost:8001`.
- **Tablets cannot reach the laptop:** missed the firewall question? Windows: Settings → Windows Security → Firewall → "Allow an app through firewall" → Python. Ubuntu / Pop!_OS with the firewall switched on: `sudo ufw allow 8000/tcp`. Many school and guest Wi-Fis keep devices apart – then your own router or the laptop's hotspot helps.
- **With Ollama or the napchat proxy:** step by step on the page [Ollama in the school Wi-Fi](#/page/school-network).
