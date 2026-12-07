# Testing napchat on real computers – checklist for Windows and Mac

Thank you for helping! 🙂 The guide "napchat on your own computer"
shows **drawn** windows. We want to know: does it look the same on real
computers? Are the buttons called the same? Does anything get stuck?

**Time:** about 20–30 minutes.
**You need:** a Windows or Mac computer, internet for the download and,
ideally, a tablet or phone in the same Wi-Fi.

---

## How the test works

1. Open the guide on a **second device**, for example your phone:
   https://thedivingshellyfish.github.io/napchat/#/page/local
2. Follow the steps for your system exactly as they are written there.
3. Tick each item below: **✅ as described** or **✏️ different**.
   For "different", note briefly what came instead.
4. **Take a screenshot of every window that opens.** This matters most.
   Name the pictures after the item, for example `W4.png` or `M3.png`.
   - Windows: **Windows key + Shift + S**, then choose the area.
   - Mac: **Cmd + Shift + 4**, then **Space** and click the window.

> 🔒 **Privacy:** screenshots sometimes show your name, e.g. in the
> path `C:\Users\Firstname` or in the menu bar. Black it out before
> sending – or just tell us to blur it.

**The test helps most** on a computer that has **no Python** yet and
has **never** run napchat. Then you see every question facilitators
see, too.

---

## About the computer

| | |
|---|---|
| System and version | Windows: Settings → System → About · Mac: Apple menu → About This Mac |
| System language | ☐ English ☐ German ☐ other: ____ |
| Browser | ☐ Edge ☐ Chrome ☐ Firefox ☐ Safari ☐ other: ____ |
| Python already installed? | ☐ no ☐ yes ☐ don't know |
| School or work computer (with restrictions)? | ☐ no ☐ yes |

---

## 🪟 Windows

| No. | Step | What the guide says happens | ✅ / ✏️ | What came instead? |
|---|---|---|---|---|
| W1 | Download the ZIP | `napchat.zip` lands in "Downloads". The browser does **not** warn | | |
| W2 | Unpack it | Right-click → **"Extract All …"** → window **"Extract Compressed (Zipped) Folders"** → **"Extract"**. Then there is a folder **napchat** | | |
| W3 | Install Python | On python.org: **"Download Python 3…"**. In the installer, tick **"Add python.exe to PATH"** at the bottom, then **"Install Now"** | | |
| W4 | Start file | Double-click **`start-napchat-windows.bat`** → blue window **"Windows protected your PC"** with the link **"More info"** | | |
| W5 | Run anyway | After "More info", **"Run anyway"** appears | | |
| W6 | Firewall | Window **"Windows Security Alert"**, tick **"Private networks"**, button **"Allow access"** | | |
| W7 | Done | A black window shows **"napchat runs."** and two addresses. The browser opens napchat by itself | | |

**Extra questions for Windows**

- [ ] Was there **no** SmartScreen warning at all at W4? Good to know.
- [ ] Did the **Microsoft Store** open instead of napchat at the first
      start? This happens when Python is missing. Please take a
      screenshot.
- [ ] If Python was installed **without** the PATH tick: what does the
      black window show?
- [ ] Was the firewall question (W6) asked at another moment, or not
      at all?

---

## 🍎 Mac

| No. | Step | What the guide says happens | ✅ / ✏️ | What came instead? |
|---|---|---|---|---|
| M1 | Download the ZIP | Safari unpacks it by itself: "Downloads" holds the folder **napchat**. With other browsers: double-click `napchat.zip` | | |
| M2 | Start file | Double-click **`start-napchat-mac.command`** → message **"… Not Opened"** with **"Done"** and **"Move to Trash"** | | |
| M3 | Settings | Apple menu → **System Settings** → **Privacy & Security** → at the bottom **"Open Anyway"**, then password or Touch ID, then **"Open Anyway"** once more | | |
| M4 | Developer tools | If Python is missing: a question about the **command line developer tools** → **"Install"**. Then double-click the start file again | | |
| M5 | Firewall | Only with the firewall on: **"accept incoming network connections?"** → **"Allow"** | | |
| M6 | Done | A Terminal window shows **"napchat runs."** and two addresses. The browser opens napchat | | |

**Extra questions for Mac**

- [ ] What does the message at M2 say **word for word**? The German
      guide uses two wordings ("wurde nicht geöffnet" and "kann nicht
      geöffnet werden") – which one is real?
- [ ] Did the double-click open the file in **Terminal** or in a
      **text editor**? The second would be a fault in the ZIP.
- [ ] Was "Open Anyway" there **right away** at M3, or only after a
      second try?
- [ ] macOS **before 15 (Sequoia)**: did right-click → **"Open"** →
      **"Open"** work?

---

## 📱 Connect the tablets (if a tablet or phone is at hand)

| No. | Step | What the guide says happens | ✅ / ✏️ | What came instead? |
|---|---|---|---|---|
| T1 | Address | The start window shows an address like `http://192.168.…:8000` under "Tablets in the same Wi-Fi" | | |
| T2 | QR code | In the creator, step "Share": below the QR code it says "It leads to this laptop's Wi-Fi address: http://…" | | |
| T3 | Scan | Point the camera app at the QR code → tap the link → napchat opens **with the setup** | | |

- [ ] T3 did not work? Then please note: which Wi-Fi was it (school,
      guest, home, hotspot)? Did it work after the card "📵 The tablet
      does not load napchat", and with which tip?

---

## 🧪 Cause small faults on purpose (1 minute each)

We want to see whether the help cards under "If something is stuck"
fit.

| No. | Do this | Expected | ✅ / ✏️ |
|---|---|---|---|
| F1 | Double-click the start file a **second time** while napchat runs | The second window says **"Port 8000 is busy – is napchat already running?"** | |
| F2 | Close the napchat window, then reload the page in the browser | The browser says "can't be reached". After another double-click it works again | |
| F3 | Save a setup in the creator, then open `http://127.0.0.1:8000` instead of `localhost` | The setup is **not** there. At `localhost` it is still there | |

---

## 🦙 Only if Ollama is installed (optional)

| No. | Do this | Expected | ✅ / ✏️ |
|---|---|---|---|
| O1 | Ollama runs; open napchat with the start file, creator → step 4 | A hint **"🦙 Ollama runs on this laptop …"** with the button **"Use Ollama"** | |
| O2 | "Use Ollama", then "Test the connection" | "✓ The AI answers …" | |
| O3 | Ask something in the chat | The answer appears **word by word** | |
| O4 | Press **"Stop the answer"** while it comes | The answer stops and ends with " …" | |

---

## At the end

- **What confused you most?**

  ____________________________________________

- **Which part of the guide helped most?**

  ____________________________________________

- **How long did it take in total?** ______ minutes

**Send back:** this list (filled in, a photo is fine) and the
screenshots, named after the numbers (W1–W7, M1–M6, T1–T3, F1–F3,
O1–O4). If there are many, only the screenshots that differ.

Thank you! 🐾
