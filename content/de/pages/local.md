---
title: Herunterladen & lokal nutzen
---

# napchat auf dem eigenen Computer

napchat läuft auch ohne Internet auf deinem Laptop. Dann bleibt alles im Raum: die Seite, die Setups und – mit [Ollama](#/page/school-network) – sogar die KI. Tablets im selben WLAN öffnen napchat einfach vom Laptop.

👉 **[napchat als ZIP herunterladen](https://github.com/thedivingshellyfish/napchat/releases/latest/download/napchat.zip)** – etwa 0,4 MB, die neueste geprüfte Version. Welche Version läuft, steht unten im Footer.

Du brauchst: einen Laptop mit Windows, macOS oder Linux, etwa 10 Minuten beim ersten Mal – und **Python 3**, ein kostenloses Programm, das die Seite ausliefert. Die Anleitung zeigt, wie du es bekommst.

> **Die Schaubilder** zeigen ungefähr, was auf deinem Bildschirm erscheint. Je nach Version stehen dort manchmal etwas andere Wörter – such nach dem hervorgehobenen Knopf 👆.

## Schritt für Schritt

:::guides
:::guide windows 🪟 Windows
### ZIP herunterladen

Klick oben auf **„napchat als ZIP herunterladen“**. Der Browser legt die Datei `napchat.zip` in den Ordner **Downloads**.

Den Ordner findest du im **Explorer** (gelbes Ordner-Symbol in der Taskleiste) links unter „Downloads“.

### Entpacken

Wichtig: napchat läuft nicht direkt aus der ZIP-Datei. Erst entpacken:

1. **Rechtsklick** auf `napchat.zip`.
2. **„Alle extrahieren …“** wählen.
3. Im Fenster auf **„Extrahieren“** klicken.

:::window ZIP-komprimierte Ordner extrahieren
Dateien werden in diesen Ordner extrahiert:
`C:\Users\…\Downloads\napchat`

- [x] Dateien nach Extrahierung anzeigen

[[!Extrahieren]] [[Abbrechen]]
:::

Jetzt gibt es den Ordner **napchat** – darin liegen die Start-Dateien.

### Python installieren (nur einmal)

1. Auf [python.org/downloads](https://www.python.org/downloads/) auf **„Download Python 3…“** klicken.
2. Die heruntergeladene Datei öffnen.
3. **Ganz wichtig:** unten das Häkchen bei **„Add python.exe to PATH“** setzen. Dann **„Install Now“**.

:::window Install Python 3 (64-bit)
Install Now – mit den Standard-Einstellungen

- [x] Use admin privileges when installing py.exe
- [x] **Add python.exe to PATH** ← dieses Häkchen!

[[!Install Now]] [[Cancel]]
:::

Python ist schon da? Dann diesen Schritt überspringen.

### Start-Datei doppelklicken

Im Ordner **napchat**: **`start-napchat-windows.bat`** doppelklicken.

Beim ersten Mal warnt Windows meist, weil die Datei aus dem Internet kommt und nicht „unterschrieben“ ist:

:::window Der Computer wurde durch Windows geschützt
Windows hat den Start einer unbekannten App verhindert. Die Ausführung dieser App stellt u. U. ein Risiko für den PC dar.

[[!Weitere Informationen]]

[[Nicht ausführen]]
:::

Auf **„Weitere Informationen“** klicken – das ist ein kleiner Link im Text.

### „Trotzdem ausführen“

Jetzt erscheint unten ein zweiter Knopf:

:::window Der Computer wurde durch Windows geschützt
App: start-napchat-windows.bat
Herausgeber: Unbekannter Herausgeber

[[!Trotzdem ausführen]] [[Nicht ausführen]]
:::

Ist das sicher? Die Start-Datei hat nur 19 Zeilen. Rechtsklick → „Bearbeiten“ zeigt sie im Editor: Sie sucht Python und startet `tools/serve.py`.

### Zugriff für das WLAN erlauben

Damit Tablets napchat öffnen können, fragt die Windows-Firewall:

:::window Windows-Sicherheitswarnung
Die Windows Defender Firewall hat einige Features dieser App blockiert. Python darf in diesen Netzwerken kommunizieren:

- [x] **Private Netzwerke**, z. B. Heim- oder Arbeitsplatznetzwerk
- [ ] Öffentliche Netzwerke

[[!Zugriff zulassen]] [[Abbrechen]]
:::

Häkchen bei **Private Netzwerke**, dann **„Zugriff zulassen“**. Nur für diesen Laptop allein (ohne Tablets) ginge auch „Abbrechen“.

### Fertig: napchat läuft

Ein schwarzes Fenster zeigt die Adressen, und der Browser öffnet napchat:

```terminal
napchat runs.  (stop: Ctrl+C or close this window)

  On this computer:          http://localhost:8000
  Tablets in the same Wi-Fi: http://192.168.0.23:8000

  Always use the same address on one device: setups are
  saved per address (localhost and 127.0.0.1 count as two).
```

**Das Fenster offen lassen**, solange ihr napchat nutzt. Schließen beendet napchat. Beim nächsten Mal reicht: Start-Datei doppelklicken.
:::
:::guide mac 🍎 macOS
### ZIP herunterladen

Klick oben auf **„napchat als ZIP herunterladen“**.

**Safari** entpackt ZIP-Dateien meist von selbst: Im Ordner **Downloads** liegt dann gleich der Ordner **napchat**. Bei anderen Browsern: `napchat.zip` im Finder doppelklicken.

Den Ordner Downloads findest du im **Finder** in der Seitenleiste – oder im Dock rechts neben dem Papierkorb.

### Start-Datei doppelklicken

Im Ordner **napchat**: **`start-napchat-mac.command`** doppelklicken.

Beim ersten Mal blockiert macOS die Datei, weil sie aus dem Internet kommt und nicht bei Apple registriert ist:

:::window „start-napchat-mac.command“ wurde nicht geöffnet
Apple konnte nicht überprüfen, ob „start-napchat-mac.command“ frei von Schadsoftware ist.

[[!Fertig]] [[In den Papierkorb legen]]
:::

Auf **„Fertig“** klicken – **nicht** „In den Papierkorb legen“.

### In den Einstellungen erlauben

1. Oben links auf das **Apple-Menü** klicken → **Systemeinstellungen**.
2. Links **„Datenschutz & Sicherheit“** wählen.
3. Rechts ganz nach unten scrollen bis „Sicherheit“.

:::window Datenschutz & Sicherheit
**Sicherheit**

„start-napchat-mac.command“ wurde blockiert, um deinen Mac zu schützen.

[[!Dennoch öffnen]]
:::

Auf **„Dennoch öffnen“** klicken, mit Passwort oder Touch ID bestätigen und im nächsten Fenster noch einmal **„Dennoch öffnen“**. Das ist nur beim ersten Mal nötig.

Älteres macOS (vor 15 „Sequoia“): Rechtsklick auf die Start-Datei → **„Öffnen“** → **„Öffnen“**.

### Entwicklerwerkzeuge installieren (falls gefragt)

Hat der Mac noch kein Python 3, bietet macOS es an:

:::window Befehlszeilen-Entwicklertools
Der Befehl „python3“ erfordert die Befehlszeilen-Entwicklertools. Möchtest du die Tools jetzt installieren?

[[Abbrechen]] [[!Installieren]]
:::

**„Installieren“** klicken, zustimmen und ein paar Minuten warten. Danach die Start-Datei **noch einmal doppelklicken**.

### Eingehende Verbindungen erlauben (falls gefragt)

Ist die Firewall des Macs eingeschaltet, fragt sie einmal:

:::window Firewall
Soll das Programm „python3“ eingehende Netzwerkverbindungen akzeptieren?

[[Ablehnen]] [[!Erlauben]]
:::

**„Erlauben“** – sonst erreichen die Tablets den Mac nicht.

### Fertig: napchat läuft

Das Terminal-Fenster zeigt die Adressen, und der Browser öffnet napchat:

```terminal
napchat runs.  (stop: Ctrl+C or close this window)

  On this computer:          http://localhost:8000
  Tablets in the same Wi-Fi: http://192.168.0.23:8000

  Always use the same address on one device: setups are
  saved per address (localhost and 127.0.0.1 count as two).
```

**Das Fenster offen lassen**, solange ihr napchat nutzt. Schließen beendet napchat. Beim nächsten Mal reicht: Start-Datei doppelklicken.
:::
:::guide linux 🐧 Linux
### ZIP herunterladen

Klick oben auf **„napchat als ZIP herunterladen“**. Die Datei landet im Ordner **Downloads**.

Python 3 ist bei Ubuntu, Pop!_OS und den meisten Linux-Systemen schon dabei.

### Entpacken

In der **Dateiverwaltung** (z. B. „Dateien“): **Rechtsklick** auf `napchat.zip` → **„Hier entpacken“** (manchmal „Entpacken nach …“).

Jetzt gibt es den Ordner **napchat**.

### Terminal im Ordner öffnen

Den Ordner **napchat** öffnen, dann **Rechtsklick auf eine freie Stelle**:

:::window napchat – Rechtsklick-Menü
- Neuer Ordner …
- Einfügen

[[!Im Terminal öffnen]]
:::

Warum nicht doppelklicken? Viele Dateiverwaltungen öffnen `start-napchat-linux.sh` sonst nur als Text. Manche bieten im Rechtsklick-Menü **„Als Programm ausführen“** – das geht auch.

### Start-Befehl eingeben

Im Terminal diesen Befehl eingeben (oder kopieren und mit Strg+Umschalt+V einfügen) und **Enter** drücken:

```text
./start-napchat-linux.sh
```

Klappt das nicht, geht es auch direkt:

```text
python3 tools/serve.py --open
```

### Fertig: napchat läuft

Das Terminal zeigt die Adressen, und der Browser öffnet napchat:

```terminal
napchat runs.  (stop: Ctrl+C or close this window)

  On this computer:          http://localhost:8000
  Tablets in the same Wi-Fi: http://192.168.0.23:8000

  Always use the same address on one device: setups are
  saved per address (localhost and 127.0.0.1 count as two).
```

**Das Terminal offen lassen**, solange ihr napchat nutzt. Schließen (oder Strg+C) beendet napchat.

Die Firewall ist bei Ubuntu und Pop!_OS meist aus. Ist sie an: `sudo ufw allow 8000/tcp`.
:::
:::

## Tablets verbinden

:::guide tablets 📱 Tablets und Handys
### Alle ins selbe WLAN

Laptop und Tablets müssen im **selben WLAN** sein.

Manche Schul- und Gäste-WLANs trennen Geräte voneinander („Client-Isolation“) – dann sehen sich Laptop und Tablets nicht. Ein eigener kleiner Router oder der **Hotspot des Laptops** hilft.

### Setup im Creator vorbereiten

Auf dem **Laptop** napchat über `http://localhost:8000` öffnen und im **Creator** das Setup bauen.

Wichtig: am Laptop selbst bleibt es immer dieselbe Adresse – der Browser speichert Setups pro Adresse.

### QR-Code zeigen

Im Creator, Schritt **„Teilen“**: Der QR-Code enthält schon die **WLAN-Adresse des Laptops** – darunter steht, wohin er führt, zum Beispiel:

> Er führt zur WLAN-Adresse dieses Laptops: http://192.168.0.23:8000

**„Groß zeigen“** am Beamer – oder als Aushang drucken.

### Mit dem Tablet scannen

1. **Kamera-App** am Tablet öffnen.
2. Auf den QR-Code richten, aus 20 bis 50 cm Abstand.
3. Den Link antippen – napchat öffnet sich mit dem Setup.

Ohne Kamera: die Adresse aus dem Startfenster im Browser eintippen, z. B. `http://192.168.0.23:8000`, und das Setup als Datei laden.
:::

## Die Adressen

**Auf dem Laptop selbst:**

```text
http://localhost:8000
```

**Auf den Tablets:** die Adresse, die das Startfenster unter „Tablets in the same Wi-Fi“ zeigt – am einfachsten über den QR-Code aus dem Creator.

- `localhost` und `127.0.0.1` heißen beide „dieser Computer“ – auf Windows, macOS und Linux gleich.
- **Aber:** Der Browser speichert Setups getrennt pro Adresse. `localhost:8000`, `127.0.0.1:8000` und `localhost:8001` sind für ihn drei verschiedene Orte. Nehmt auf einem Gerät **immer dieselbe Adresse**.
- **Auf Tablets nie `localhost`:** Dort meint es das Tablet selbst.

## Wenn es klemmt

Klick auf das, was du siehst – darunter steht, woran es liegt und was hilft.

### Beim Starten

:::problem ⚡ Das schwarze Fenster zeigt „Python 3 is missing“
**Woran liegt's?** Python fehlt, oder Windows findet es nicht.

```terminal
Python 3 is missing. Install it from https://www.python.org/downloads/
and tick "Add python.exe to PATH".
Drücken Sie eine beliebige Taste . . .
```

**So geht's:**

1. Python von [python.org](https://www.python.org/downloads/) installieren – mit Häkchen bei **„Add python.exe to PATH“** (siehe Anleitung oben, Windows, Schritt 3).
2. Schon installiert, aber ohne Häkchen? Den Installer noch einmal öffnen → **„Modify“** → weiter → **„Add Python to environment variables“** ankreuzen.
3. Danach die Start-Datei erneut doppelklicken.
:::

:::problem 🛒 Windows öffnet den Microsoft Store
**Woran liegt's?** Windows hat einen „Platzhalter“ für Python, der zum Store führt, solange das echte Python fehlt.

**So geht's:** Entweder Python im Store installieren (geht auch) – oder Python von python.org installieren (mit „Add python.exe to PATH“). Danach die Start-Datei erneut doppelklicken.
:::

:::problem 🍎 macOS: „kann nicht geöffnet werden“ – und kein „Dennoch öffnen“ zu sehen
**Woran liegt's?** Der Knopf erscheint in den Einstellungen erst, **nachdem** du die Datei einmal doppelgeklickt und mit „Fertig“ geschlossen hast – und nur etwa eine Stunde lang.

**So geht's:**

1. Start-Datei doppelklicken → **„Fertig“**.
2. Gleich danach: Systemeinstellungen → **Datenschutz & Sicherheit** → ganz nach unten → **„Dennoch öffnen“**.

Oder ganz ohne Start-Datei: im Finder Rechtsklick auf den Ordner **napchat** → **Dienste** → **„Neues Terminal beim Ordner“** und eingeben:

```text
python3 tools/serve.py --open
```
:::

:::problem 🐧 Linux: Doppelklick öffnet nur einen Texteditor
**Woran liegt's?** Viele Dateiverwaltungen öffnen Skripte zum Lesen, nicht zum Starten.

**So geht's:** Im Ordner napchat Rechtsklick auf eine freie Stelle → **„Im Terminal öffnen“** → `./start-napchat-linux.sh` eingeben. Meldet das Terminal „Keine Berechtigung“ (Permission denied):

```text
python3 tools/serve.py --open
```
:::

:::problem 🚪 „Port 8000 is busy“
**Woran liegt's?** napchat läuft schon – meist in einem anderen Fenster, das noch offen ist. Oder ein anderes Programm nutzt den Port 8000.

```terminal
Port 8000 is busy – is napchat already running?
Another port: python3 tools/serve.py 8001
```

**So geht's:**

1. Nach dem anderen napchat-Fenster suchen (Taskleiste / Dock) – läuft es, einfach weiter nutzen: `http://localhost:8000`.
2. Sonst einen anderen Port nehmen: `python3 tools/serve.py 8001` und `http://localhost:8001` öffnen. Achtung: Setups vom Port 8000 sind dort nicht zu sehen (andere Adresse).
:::

### Im Browser

:::problem 🚫 „Die Website ist nicht erreichbar“ oder „Verbindung abgelehnt“
**Woran liegt's?** napchat läuft gerade nicht – das Startfenster wurde geschlossen, oder der Laptop war im Ruhezustand.

**So geht's:** Start-Datei noch einmal doppelklicken und das Fenster offen lassen. Dann die Seite neu laden.
:::

:::problem 🗂️ Meine Setups sind weg
**Woran liegt's?** Der Browser speichert Setups **pro Adresse und pro Browser**. Sie „fehlen“, wenn du napchat über eine andere Adresse öffnest (`127.0.0.1` statt `localhost`, anderer Port, GitHub-Seite statt Laptop), einen anderen Browser nimmst oder ein privates Fenster.

**So geht's:**

1. Die alte Adresse wieder öffnen – dort ist das Setup noch.
2. Im Creator **als Datei exportieren** und unter der neuen Adresse **importieren**.
3. Ab jetzt immer dieselbe Adresse nehmen, am Laptop `http://localhost:8000`.
:::

:::problem 🕰️ napchat zeigt noch die alte Version
**Woran liegt's?** Der Browser hat eine Kopie für die Offline-Nutzung behalten.

**So geht's:** Die Seite neu laden – mit **Strg+Umschalt+R** (Mac: **Cmd+Umschalt+R**). Unten im Footer steht, welche Version läuft.
:::

### Auf den Tablets

:::problem 📵 Das Tablet lädt napchat nicht (Zeitüberschreitung)
**Woran liegt's?** Das Tablet erreicht den Laptop nicht. Meist eins von drei Dingen:

1. **Anderes WLAN:** Tablet und Laptop müssen im selben WLAN sein.
2. **Firewall:** Der Laptop lässt keine Verbindungen von außen zu.
3. **Getrennte Geräte:** Das WLAN trennt Geräte voneinander („Client-Isolation“, häufig in Gäste- und Schul-WLANs).

**So geht's:**

1. Am Tablet in den WLAN-Einstellungen prüfen: gleicher Name wie am Laptop?
2. Am Laptop: **Windows** – Einstellungen → Windows-Sicherheit → Firewall- & Netzwerkschutz → „Zugriff von App durch Firewall zulassen“ → bei **Python** „Privat“ ankreuzen. **macOS** – Systemeinstellungen → Netzwerk → Firewall → Optionen → python3 erlauben. **Linux** – `sudo ufw allow 8000/tcp`.
3. Hilft das nicht: den **Hotspot des Laptops** einschalten und die Tablets damit verbinden. Danach napchat neu starten – das Startfenster zeigt dann die neue Adresse.
:::

:::problem 🔳 Der QR-Code führt ins Leere
**Woran liegt's?** Der QR-Code nimmt die Adresse, unter der der Creator gerade offen ist. War das die GitHub-Seite oder eine alte WLAN-Adresse, landen die Tablets dort.

**So geht's:** Den Creator am Laptop über `http://localhost:8000` öffnen. Unter dem QR-Code muss stehen: „Er führt zur WLAN-Adresse dieses Laptops: http://…“. Steht da nichts, hat der Laptop gerade kein WLAN.
:::

### Im Chat

:::problem 🤖 „Die KI war nicht erreichbar“
**Woran liegt's?** napchat läuft, aber die KI (z. B. Ollama) antwortet nicht – nicht gestartet, falsche Adresse, oder sie blockiert die Seite.

**So geht's:** Im Creator, Schritt 4, auf **„Verbindung testen“** klicken. napchat sagt dann genau, was fehlt – und schlägt die Modelle vor, die der Server hat. Für Ollama im WLAN: Schritt für Schritt auf der Seite [Ollama im Schul-WLAN](#/page/school-network).
:::
