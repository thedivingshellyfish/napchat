# napchat auf echten Rechnern testen – Checkliste für Windows und Mac

Danke fürs Mitmachen! 🙂 Die Anleitung „napchat auf dem eigenen Computer“
zeigt **gezeichnete** Fenster. Wir wollen wissen: Sieht es auf echten
Rechnern genauso aus? Heißen die Knöpfe gleich? Klemmt irgendwo etwas?

**Dauer:** etwa 20–30 Minuten.
**Du brauchst:** einen Windows- oder Mac-Rechner, Internet für den
Download und am besten ein Tablet oder Handy im selben WLAN.

---

## So läuft der Test

1. Öffne die Anleitung auf einem **zweiten Gerät**, zum Beispiel auf
   dem Handy:
   https://thedivingshellyfish.github.io/napchat/#/page/local
2. Geh die Schritte für dein System genau so durch, wie sie dort
   stehen.
3. Hake bei jedem Punkt unten an: **✅ wie beschrieben** oder **✏️ anders**.
   Bei „anders“ notier kurz, was stattdessen kam.
4. **Mach von jedem Fenster, das aufgeht, einen Screenshot.** Das ist das
   Wichtigste. Benenne die Bilder nach dem Punkt, zum Beispiel
   `W4.png` oder `M3.png`.
   - Windows: **Windows-Taste + Umschalt + S**, dann den Bereich wählen.
   - Mac: **Cmd + Umschalt + 4**, dann **Leertaste** und aufs Fenster
     klicken.

> 🔒 **Datenschutz:** Auf Screenshots steht manchmal dein Name, z. B. im
> Pfad `C:\Users\Vorname` oder oben in der Menüleiste. Schwärze ihn
> vor dem Verschicken – oder schreib einfach dazu, dass wir ihn
> unkenntlich machen sollen.

**Am meisten bringt der Test**, wenn auf dem Rechner noch **kein
Python** installiert ist und napchat **noch nie** lief. Dann siehst du
alle Fragen, die auch Workshop-Leitungen sehen.

---

## Angaben zum Rechner

| | |
|---|---|
| System und Version | Windows: Einstellungen → System → Info · Mac: Apple-Menü → Über diesen Mac |
| Sprache des Systems | ☐ Deutsch ☐ Englisch ☐ andere: ____ |
| Browser | ☐ Edge ☐ Chrome ☐ Firefox ☐ Safari ☐ anderer: ____ |
| Python schon da? | ☐ nein ☐ ja ☐ weiß nicht |
| Schul- oder Dienstrechner (mit Einschränkungen)? | ☐ nein ☐ ja |

---

## 🪟 Windows

| Nr. | Schritt | Was laut Anleitung passiert | ✅ / ✏️ | Was stattdessen? |
|---|---|---|---|---|
| W1 | ZIP herunterladen | `napchat.zip` landet in „Downloads“. Der Browser warnt **nicht** | | |
| W2 | Entpacken | Rechtsklick → **„Alle extrahieren …“** → Fenster **„ZIP-komprimierte Ordner extrahieren“** → **„Extrahieren“**. Danach gibt es einen Ordner **napchat** | | |
| W3 | Python installieren | Auf python.org: **„Download Python 3…“**. Im Installer unten das Häkchen **„Add python.exe to PATH“**, dann **„Install Now“** | | |
| W4 | Start-Datei | Doppelklick auf **`start-napchat-windows.bat`** → blaues Fenster **„Der Computer wurde durch Windows geschützt“** mit dem Link **„Weitere Informationen“** | | |
| W5 | Trotzdem ausführen | Nach „Weitere Informationen“ erscheint **„Trotzdem ausführen“** | | |
| W6 | Firewall | Fenster **„Windows-Sicherheitswarnung“**, Häkchen bei **„Private Netzwerke“**, Knopf **„Zugriff zulassen“** | | |
| W7 | Fertig | Ein schwarzes Fenster zeigt **„napchat runs.“** und zwei Adressen. Der Browser öffnet napchat von allein | | |

**Zusatzfragen Windows**

- [ ] Kam bei W4 **gar keine** SmartScreen-Warnung? Das ist gut zu wissen.
- [ ] Hat sich beim ersten Start statt napchat der **Microsoft Store**
      geöffnet? Das passiert, wenn Python fehlt. Bitte Screenshot.
- [ ] Wenn Python **ohne** das PATH-Häkchen installiert wurde: Was zeigt
      das schwarze Fenster?
- [ ] Wurde die Firewall-Frage (W6) zu einem anderen Zeitpunkt gestellt,
      oder gar nicht?

---

## 🍎 Mac

| Nr. | Schritt | Was laut Anleitung passiert | ✅ / ✏️ | Was stattdessen? |
|---|---|---|---|---|
| M1 | ZIP herunterladen | Safari entpackt von selbst: In „Downloads“ liegt der Ordner **napchat**. Mit anderen Browsern: `napchat.zip` doppelklicken | | |
| M2 | Start-Datei | Doppelklick auf **`start-napchat-mac.command`** → Meldung **„… wurde nicht geöffnet“** mit **„Fertig“** und **„In den Papierkorb legen“** | | |
| M3 | Einstellungen | Apple-Menü → **Systemeinstellungen** → **Datenschutz & Sicherheit** → ganz unten **„Dennoch öffnen“**, dann Passwort oder Touch ID, dann noch einmal **„Dennoch öffnen“** | | |
| M4 | Entwicklerwerkzeuge | Falls Python fehlt: Frage nach den **Befehlszeilen-Entwicklertools** → **„Installieren“**. Danach die Start-Datei noch einmal doppelklicken | | |
| M5 | Firewall | Nur bei eingeschalteter Firewall: **„Eingehende Netzwerkverbindungen akzeptieren?“** → **„Erlauben“** | | |
| M6 | Fertig | Ein Terminal-Fenster zeigt **„napchat runs.“** und zwei Adressen. Der Browser öffnet napchat | | |

**Zusatzfragen Mac**

- [ ] Wie heißt die Meldung bei M2 **wörtlich**? Die Anleitung sagt an
      einer Stelle „wurde nicht geöffnet“ und an einer anderen „kann
      nicht geöffnet werden“. Welche Fassung stimmt?
- [ ] Hat der Doppelklick die Datei im **Terminal** geöffnet oder im
      **Texteditor**? Das zweite wäre ein Fehler im ZIP.
- [ ] Gab es bei M3 den Knopf „Dennoch öffnen“ **sofort**, oder erst
      nach einem zweiten Versuch?
- [ ] macOS-Version **vor 15 (Sequoia)**: Hat Rechtsklick → **„Öffnen“**
      → **„Öffnen“** funktioniert?

---

## 📱 Tablets verbinden (wenn ein Tablet oder Handy da ist)

| Nr. | Schritt | Was laut Anleitung passiert | ✅ / ✏️ | Was stattdessen? |
|---|---|---|---|---|
| T1 | Adresse | Im Startfenster steht unter „Tablets in the same Wi-Fi“ eine Adresse wie `http://192.168.…:8000` | | |
| T2 | QR-Code | Im Creator, Schritt „Teilen“: Unter dem QR-Code steht „Er führt zur WLAN-Adresse dieses Laptops: http://…“ | | |
| T3 | Scannen | Kamera-App aufs QR-Code halten → Link antippen → napchat öffnet sich **mit dem Setup** | | |

- [ ] Hat T3 nicht geklappt? Dann bitte notieren: Welches WLAN war es
      (Schule, Gäste, zu Hause, Hotspot)? Hat es nach dem Abschnitt
      „📵 Das Tablet lädt napchat nicht“ geklappt, und mit welchem Tipp?

---

## 🧪 Kleine Fehler absichtlich auslösen (je 1 Minute)

Wir wollen sehen, ob die Hilfe-Karten unter „Wenn es klemmt“ passen.

| Nr. | Mach das | Erwartet | ✅ / ✏️ |
|---|---|---|---|
| F1 | Die Start-Datei ein **zweites Mal** doppelklicken, während napchat läuft | Das zweite Fenster sagt **„Port 8000 is busy – is napchat already running?“** | |
| F2 | Das napchat-Fenster schließen, dann die Seite im Browser neu laden | Der Browser sagt „nicht erreichbar“. Nach erneutem Doppelklick geht es wieder | |
| F3 | Im Creator ein Setup speichern, dann `http://127.0.0.1:8000` statt `localhost` öffnen | Das Setup ist dort **nicht** zu sehen. Unter `localhost` ist es noch da | |

---

## 🦙 Nur wenn Ollama installiert ist (optional)

| Nr. | Mach das | Erwartet | ✅ / ✏️ |
|---|---|---|---|
| O1 | Ollama läuft, napchat über die Start-Datei öffnen, Creator → Schritt 4 | Ein Hinweis **„🦙 Ollama läuft auf diesem Laptop …“** mit dem Knopf **„Ollama übernehmen“** | |
| O2 | „Ollama übernehmen“, dann „Verbindung testen“ | „✓ Die KI antwortet …“ | |
| O3 | Im Chat etwas fragen | Die Antwort erscheint **Wort für Wort** | |
| O4 | Während der Antwort **„Antwort stoppen“** drücken | Die Antwort bleibt stehen und endet mit „ …“ | |

---

## Zum Schluss

- **Was hat dich am meisten verwirrt?**

  ____________________________________________

- **Welche Stelle in der Anleitung war am hilfreichsten?**

  ____________________________________________

- **Wie lange hat es insgesamt gedauert?** ______ Minuten

**Zurückschicken:** diese Liste (ausgefüllt, gern auch als Foto) und die
Screenshots, benannt nach den Nummern (W1–W7, M1–M6, T1–T3, F1–F3,
O1–O4). Bitte nur die Screenshots mit Abweichungen, wenn es viele sind.

Vielen Dank! 🐾
