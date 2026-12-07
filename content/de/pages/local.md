---
title: Herunterladen & lokal nutzen
---

# napchat auf dem eigenen Computer

napchat läuft auch ohne Internet auf deinem Laptop. Dann bleibt alles im Raum: die Seite, die Setups und – mit [Ollama](#/page/school-network) – sogar die KI. Tablets im selben WLAN öffnen napchat einfach vom Laptop.

## 1. Herunterladen

👉 **[napchat als ZIP herunterladen](https://github.com/thedivingshellyfish/napchat/releases/latest/download/napchat.zip)** – etwa 0,4 MB, die neueste geprüfte Version. Welche Version läuft, steht unten im Footer.

Die ZIP-Datei entpacken (Windows: Rechtsklick → „Alle extrahieren“). Es entsteht der Ordner `napchat`. Für ein Update einfach wieder herunterladen: Setups und Einstellungen bleiben im Browser.

Alle Versionen mit ihren Änderungen: [Releases auf GitHub](https://github.com/thedivingshellyfish/napchat/releases). Wer den allerneuesten, noch ungeprüften Stand ausprobieren will: [Entwicklungsstand als ZIP](https://github.com/thedivingshellyfish/napchat/archive/refs/heads/main.zip) (Ordner `napchat-main`).

## 2. Python 3 (einmalig)

napchat braucht nur Python 3, um die Seite auszuliefern. Sonst muss nichts installiert werden.

- **Windows:** von [python.org](https://www.python.org/downloads/) installieren und dabei **„Add python.exe to PATH“** ankreuzen.
- **macOS:** Beim ersten Start fragt macOS, ob die Entwicklerwerkzeuge installiert werden sollen – „Installieren“ wählen. Oder von python.org.
- **Ubuntu, Pop!_OS und andere Linux:** ist schon dabei.

## 3. Starten

Im Ordner `napchat` doppelklicken auf:

| System | Datei | Beim ersten Mal |
| --- | --- | --- |
| Windows | `start-napchat-windows.bat` | „Der Computer wurde geschützt“ → „Weitere Informationen“ → „Trotzdem ausführen“. Fragt die Firewall: für **private Netzwerke** zulassen. |
| macOS | `start-napchat-mac.command` | Rechtsklick → „Öffnen“ → „Öffnen“. Klappt das nicht: Systemeinstellungen → Datenschutz & Sicherheit → „Dennoch öffnen“. Fragt macOS nach eingehenden Verbindungen: „Erlauben“. |
| Ubuntu / Pop!_OS | `start-napchat-linux.sh` | Rechtsklick → „Als Programm ausführen“. |

Ein Fenster zeigt die Adressen, und der Browser öffnet napchat. **Das Fenster offen lassen**, solange ihr napchat nutzt. Schließen beendet napchat.

Oder im Terminal, im Ordner `napchat` (Windows: `py` statt `python3`):

```text
python3 tools/serve.py --open
```

## 4. Die Adressen

**Auf dem Laptop selbst:**

```text
http://localhost:8000
```

**Auf den Tablets:** die Adresse, die das Startfenster unter „Tablets in the same Wi-Fi“ zeigt, zum Beispiel `http://192.168.0.23:8000`. Am einfachsten: Setup-Link oder QR-Code aus dem Creator nehmen – wenn napchat auf dem Laptop läuft, enthalten sie automatisch diese WLAN-Adresse.

### localhost oder 127.0.0.1?

- Beide heißen „dieser Computer“ – auf Windows, macOS und Linux gleich. napchat hört auf beide.
- **Aber:** Der Browser speichert Setups und Einstellungen getrennt pro Adresse. `localhost:8000`, `127.0.0.1:8000` und `localhost:8001` sind für ihn drei verschiedene Orte. Nehmt auf einem Gerät **immer dieselbe Adresse** – am besten `http://localhost:8000`.
- **Auf Tablets nie `localhost`:** Dort meint es das Tablet selbst. Tablets brauchen die WLAN-Adresse des Laptops.
- Die WLAN-Adresse kann sich an einem anderen Tag oder in einem anderen WLAN ändern. Das Startfenster zeigt immer die aktuelle.
- Setups von <https://thedivingshellyfish.github.io/napchat/> sind lokal nicht von selbst da (andere Adresse): dort im Creator als Datei exportieren, lokal importieren.

## Wenn es klemmt

- **„Port 8000 is busy“:** napchat läuft schon (anderes Fenster) – oder ein anderes Programm nutzt den Port. Dann `python3 tools/serve.py 8001` und `http://localhost:8001` nehmen.
- **Tablets erreichen den Laptop nicht:** Firewall-Frage verpasst? Windows: Einstellungen → Windows-Sicherheit → Firewall → „Zugriff von App durch Firewall zulassen“ → Python. Ubuntu / Pop!_OS mit eingeschalteter Firewall: `sudo ufw allow 8000/tcp`. Viele Schul- und Gäste-WLANs trennen Geräte voneinander – dann hilft ein eigener Router oder der Hotspot des Laptops.
- **Mit Ollama oder dem napchat-Proxy:** Schritt für Schritt auf der Seite [Ollama im Schul-WLAN](#/page/school-network).
