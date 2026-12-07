---
title: Download & run locally
---

# napchat on your own computer

napchat also runs without internet on your laptop. Then everything stays in the room: the page, the setups and – with [Ollama](#/page/school-network) – even the AI. Tablets in the same Wi-Fi simply open napchat from the laptop.

👉 **[Download napchat as a ZIP](https://github.com/thedivingshellyfish/napchat/releases/latest/download/napchat.zip)** – about 0.4 MB, the latest checked version. The footer shows which version is running.

You need: a laptop with Windows, macOS or Linux, about 10 minutes the first time – and **Python 3**, a free program that serves the page. The guide shows how to get it.

> **The drawings** show roughly what appears on your screen. Depending on the version, the words can be a little different – look for the highlighted button 👆.

## Step by step

:::guides
:::guide windows 🪟 Windows
### Download the ZIP

Click **"Download napchat as a ZIP"** above. The browser puts the file `napchat.zip` into the folder **Downloads**.

You find the folder in **File Explorer** (yellow folder icon in the taskbar), on the left under "Downloads".

### Unpack it

Important: napchat does not run from inside the ZIP file. Unpack it first:

1. **Right-click** `napchat.zip`.
2. Choose **"Extract All …"**.
3. In the window, click **"Extract"**.

:::window Extract Compressed (Zipped) Folders
Files will be extracted to this folder:
`C:\Users\…\Downloads\napchat`

- [x] Show extracted files when complete

[[!Extract]] [[Cancel]]
:::

Now there is the folder **napchat** – the start files are inside.

### Install Python (only once)

1. On [python.org/downloads](https://www.python.org/downloads/), click **"Download Python 3…"**.
2. Open the downloaded file.
3. **Very important:** tick **"Add python.exe to PATH"** at the bottom. Then **"Install Now"**.

:::window Install Python 3 (64-bit)
Install Now – with the default settings

- [x] Use admin privileges when installing py.exe
- [x] **Add python.exe to PATH** ← this one!

[[!Install Now]] [[Cancel]]
:::

Python is already there? Then skip this step.

### Double-click the start file

In the folder **napchat**: double-click **`start-napchat-windows.bat`**.

The first time, Windows usually warns you, because the file comes from the internet and is not "signed":

:::window Windows protected your PC
Windows prevented an unrecognized app from starting. Running this app might put your PC at risk.

[[!More info]]

[[Don't run]]
:::

Click **"More info"** – it is a small link in the text.

### "Run anyway"

Now a second button appears at the bottom:

:::window Windows protected your PC
App: start-napchat-windows.bat
Publisher: Unknown publisher

[[!Run anyway]] [[Don't run]]
:::

Is this safe? The start file has only 19 lines. Right-click → "Edit" shows it in Notepad: it looks for Python and starts `tools/serve.py`.

### Allow access for the Wi-Fi

So that tablets can open napchat, the Windows firewall asks:

:::window Windows Security Alert
Windows Defender Firewall has blocked some features of this app. Allow Python to communicate on these networks:

- [x] **Private networks**, such as my home or work network
- [ ] Public networks

[[!Allow access]] [[Cancel]]
:::

Tick **Private networks**, then **"Allow access"**. For this laptop alone (no tablets), "Cancel" would work too.

### Done: napchat runs

A black window shows the addresses, and the browser opens napchat:

```terminal
napchat runs.  (stop: Ctrl+C or close this window)

  On this computer:          http://localhost:8000
  Tablets in the same Wi-Fi: http://192.168.0.23:8000

  Always use the same address on one device: setups are
  saved per address (localhost and 127.0.0.1 count as two).
```

**Keep the window open** while you use napchat. Closing it stops napchat. Next time: just double-click the start file.
:::
:::guide mac 🍎 macOS
### Download the ZIP

Click **"Download napchat as a ZIP"** above.

**Safari** usually unpacks ZIP files by itself: the folder **Downloads** then already holds the folder **napchat**. With other browsers: double-click `napchat.zip` in Finder.

You find the folder Downloads in **Finder** in the sidebar – or in the Dock next to the Trash.

### Double-click the start file

In the folder **napchat**: double-click **`start-napchat-mac.command`**.

The first time, macOS blocks the file, because it comes from the internet and is not registered with Apple:

:::window "start-napchat-mac.command" Not Opened
Apple could not verify "start-napchat-mac.command" is free of malware.

[[!Done]] [[Move to Trash]]
:::

Click **"Done"** – **not** "Move to Trash".

### Allow it in the settings

1. Click the **Apple menu** at the top left → **System Settings**.
2. On the left, choose **"Privacy & Security"**.
3. On the right, scroll all the way down to "Security".

:::window Privacy & Security
**Security**

"start-napchat-mac.command" was blocked to protect your Mac.

[[!Open Anyway]]
:::

Click **"Open Anyway"**, confirm with your password or Touch ID, and click **"Open Anyway"** once more in the next window. This is needed only the first time.

Older macOS (before 15 "Sequoia"): right-click the start file → **"Open"** → **"Open"**.

### Install the developer tools (if asked)

If the Mac has no Python 3 yet, macOS offers it:

:::window Command line developer tools
The "python3" command requires the command line developer tools. Would you like to install the tools now?

[[Cancel]] [[!Install]]
:::

Click **"Install"**, agree and wait a few minutes. Then **double-click the start file again**.

### Allow incoming connections (if asked)

If the Mac's firewall is on, it asks once:

:::window Firewall
Do you want the application "python3" to accept incoming network connections?

[[Deny]] [[!Allow]]
:::

**"Allow"** – otherwise the tablets cannot reach the Mac.

### Done: napchat runs

The Terminal window shows the addresses, and the browser opens napchat:

```terminal
napchat runs.  (stop: Ctrl+C or close this window)

  On this computer:          http://localhost:8000
  Tablets in the same Wi-Fi: http://192.168.0.23:8000

  Always use the same address on one device: setups are
  saved per address (localhost and 127.0.0.1 count as two).
```

**Keep the window open** while you use napchat. Closing it stops napchat. Next time: just double-click the start file.
:::
:::guide linux 🐧 Linux
### Download the ZIP

Click **"Download napchat as a ZIP"** above. The file lands in the folder **Downloads**.

Python 3 is already there on Ubuntu, Pop!_OS and most Linux systems.

### Unpack it

In the **file manager** (e.g. "Files"): **right-click** `napchat.zip` → **"Extract Here"** (sometimes "Extract to …").

Now there is the folder **napchat**.

### Open a terminal in the folder

Open the folder **napchat**, then **right-click an empty spot**:

:::window napchat – right-click menu
- New Folder …
- Paste

[[!Open in Terminal]]
:::

Why not double-click? Many file managers only open `start-napchat-linux.sh` as text. Some offer **"Run as a Program"** in the right-click menu – that works too.

### Type the start command

In the terminal, type this command (or copy it and paste with Ctrl+Shift+V) and press **Enter**:

```text
./start-napchat-linux.sh
```

If that does not work, this works directly:

```text
python3 tools/serve.py --open
```

### Done: napchat runs

The terminal shows the addresses, and the browser opens napchat:

```terminal
napchat runs.  (stop: Ctrl+C or close this window)

  On this computer:          http://localhost:8000
  Tablets in the same Wi-Fi: http://192.168.0.23:8000

  Always use the same address on one device: setups are
  saved per address (localhost and 127.0.0.1 count as two).
```

**Keep the terminal open** while you use napchat. Closing it (or Ctrl+C) stops napchat.

The firewall is usually off on Ubuntu and Pop!_OS. If it is on: `sudo ufw allow 8000/tcp`.
:::
:::

## Connect the tablets

:::guide tablets 📱 Tablets and phones
### Everyone in the same Wi-Fi

The laptop and the tablets must be in the **same Wi-Fi**.

Some school and guest Wi-Fis keep devices apart ("client isolation") – then the laptop and the tablets cannot see each other. Your own small router or the **laptop's hotspot** helps.

### Prepare the setup in the creator

On the **laptop**, open napchat at `http://localhost:8000` and build the setup in the **creator**.

Important: on the laptop itself, always use this same address – the browser keeps setups per address.

### Show the QR code

In the creator, step **"Share"**: the QR code already holds the **laptop's Wi-Fi address** – the line below it says where it leads, for example:

> It leads to this laptop's Wi-Fi address: http://192.168.0.23:8000

**"Show big"** on the projector – or print it as a poster.

### Scan it with the tablet

1. Open the **camera app** on the tablet.
2. Point it at the QR code, from 20 to 50 cm away.
3. Tap the link – napchat opens with the setup.

Without a camera: type the address from the start window into the browser, e.g. `http://192.168.0.23:8000`, and load the setup as a file.
:::

## The addresses

**On the laptop itself:**

```text
http://localhost:8000
```

**On the tablets:** the address the start window shows under "Tablets in the same Wi-Fi" – easiest by the QR code from the creator.

- `localhost` and `127.0.0.1` both mean "this computer" – the same on Windows, macOS and Linux.
- **But:** the browser keeps setups separately for each address. `localhost:8000`, `127.0.0.1:8000` and `localhost:8001` are three different places to it. On one device, **always use the same address**.
- **Never `localhost` on tablets:** there it means the tablet itself.

## If something is stuck

Click what you see – below it says why and what helps.

### When starting

:::problem ⚡ The black window says "Python 3 is missing"
**Why?** Python is missing, or Windows cannot find it.

```terminal
Python 3 is missing. Install it from https://www.python.org/downloads/
and tick "Add python.exe to PATH".
Press any key to continue . . .
```

**What helps:**

1. Install Python from [python.org](https://www.python.org/downloads/) – with **"Add python.exe to PATH"** ticked (see the guide above, Windows, step 3).
2. Already installed, but without the tick? Open the installer again → **"Modify"** → next → tick **"Add Python to environment variables"**.
3. Then double-click the start file again.
:::

:::problem 🛒 Windows opens the Microsoft Store
**Why?** Windows has a "placeholder" for Python that leads to the Store as long as the real Python is missing.

**What helps:** Either install Python from the Store (works too) – or install Python from python.org (with "Add python.exe to PATH"). Then double-click the start file again.
:::

:::problem 🍎 macOS: "Not Opened" – and no "Open Anyway" to see
**Why?** The button only appears in the settings **after** you double-clicked the file once and closed the message with "Done" – and only for about an hour.

**What helps:**

1. Double-click the start file → **"Done"**.
2. Right after: System Settings → **Privacy & Security** → all the way down → **"Open Anyway"**.

Or without the start file: in Finder, right-click the folder **napchat** → **Services** → **"New Terminal at Folder"** and type:

```text
python3 tools/serve.py --open
```
:::

:::problem 🐧 Linux: double-click only opens a text editor
**Why?** Many file managers open scripts to read them, not to start them.

**What helps:** In the folder napchat, right-click an empty spot → **"Open in Terminal"** → type `./start-napchat-linux.sh`. If the terminal says "Permission denied":

```text
python3 tools/serve.py --open
```
:::

:::problem 🚪 "Port 8000 is busy"
**Why?** napchat is already running – usually in another window that is still open. Or another program uses port 8000.

```terminal
Port 8000 is busy – is napchat already running?
Another port: python3 tools/serve.py 8001
```

**What helps:**

1. Look for the other napchat window (taskbar / Dock) – if it runs, simply keep using it: `http://localhost:8000`.
2. Otherwise use another port: `python3 tools/serve.py 8001` and open `http://localhost:8001`. Note: setups from port 8000 do not show there (another address).
:::

### In the browser

:::problem 🚫 "This site can't be reached" or "connection refused"
**Why?** napchat is not running right now – the start window was closed, or the laptop was asleep.

**What helps:** Double-click the start file again and keep the window open. Then reload the page.
:::

:::problem 🗂️ My setups are gone
**Why?** The browser keeps setups **per address and per browser**. They are "missing" when you open napchat at another address (`127.0.0.1` instead of `localhost`, another port, the GitHub page instead of the laptop), use another browser or a private window.

**What helps:**

1. Open the old address again – the setup is still there.
2. In the creator, **export it as a file** and **import** it at the new address.
3. From now on, always use the same address, on the laptop `http://localhost:8000`.
:::

:::problem 🕰️ napchat still shows the old version
**Why?** The browser kept a copy for offline use.

**What helps:** Reload the page – with **Ctrl+Shift+R** (Mac: **Cmd+Shift+R**). The footer shows which version is running.
:::

### On the tablets

:::problem 📵 The tablet does not load napchat (timeout)
**Why?** The tablet cannot reach the laptop. Usually one of three things:

1. **Another Wi-Fi:** the tablet and the laptop must be in the same Wi-Fi.
2. **Firewall:** the laptop does not allow connections from outside.
3. **Devices kept apart:** the Wi-Fi keeps devices apart ("client isolation", common in guest and school Wi-Fis).

**What helps:**

1. On the tablet, check the Wi-Fi settings: the same name as on the laptop?
2. On the laptop: **Windows** – Settings → Windows Security → Firewall & network protection → "Allow an app through firewall" → tick "Private" for **Python**. **macOS** – System Settings → Network → Firewall → Options → allow python3. **Linux** – `sudo ufw allow 8000/tcp`.
3. If that does not help: switch on the **laptop's hotspot** and connect the tablets to it. Then restart napchat – the start window then shows the new address.
:::

:::problem 🔳 The QR code leads nowhere
**Why?** The QR code takes the address at which the creator is open right now. If that was the GitHub page or an old Wi-Fi address, the tablets end up there.

**What helps:** Open the creator on the laptop at `http://localhost:8000`. Below the QR code it must say: "It leads to this laptop's Wi-Fi address: http://…". If it says nothing, the laptop has no Wi-Fi right now.
:::

### In the chat

:::problem 🤖 "The AI could not be reached"
**Why?** napchat runs, but the AI (e.g. Ollama) does not answer – not started, wrong address, or it blocks the page.

**What helps:** In the creator, step 4, click **"Test the connection"**. napchat then says exactly what is missing – and suggests the models the server has. For Ollama in the Wi-Fi: step by step on the page [Ollama in the school Wi-Fi](#/page/school-network).
:::
