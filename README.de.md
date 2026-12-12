# napc*h*at

> 🌐 [English](README.md) · **Deutsch**

**Spielerische Workshops zu Chatbots, Bias und Vielfalt.**
napchat ist ein freies Werkzeug für die Medienpädagogik. Jugendliche
chatten als fiktive Figur mit Chatbots, gestalten Katzen-Avatare,
schreiben die Regeln für eigene Bots – und finden heraus, wessen
Weltbild KI wiederholt. Mit Blick auf Vielfalt und intersektionale
Perspektiven.

- 🐱 läuft im Browser, **trackt nichts**, einmal geöffnet auch
  offline (installierbare App) oder lokal gestartet
- 🌍 Englisch und Deutsch, alle Texte als Markdown
- ♿ von Anfang an für **WCAG 2.2 AA** gebaut
- 🔒 datenschutzfreundliche KI: lokale Modelle zuerst (Ollama,
  LM Studio …), EU-Anbieter wie Mistral AI als Option
- 📦 Export und Import jedes Workshop-Setups

👉 **Ausprobieren:** <https://thedivingshellyfish.github.io/napchat/>

## Was napchat kann

| Bereich | Was es gibt |
| --- | --- |
| Startseite | Drei Wege zum Start, Karten-Galerie der Methoden, Tag/Nacht-Look, Wiese mit Katzen und einer Qualle, die mit ihnen spielt |
| Menü | Eine Zeile am Desktop, auf dem Handy ein kleiner Knopf „Menü“; aktuelle Seite markiert |
| Methoden | Workshop-Tag „Die perfekte Queer-KI selbst bauen“, „Die Schnurr-KI“, „Drei Näpfe“, „Der Regenbogenkorb“, „Wer hat die Katze gefüttert?“ – lesen, herunterladen, drucken |
| Creator | 5 Schritte: Schnellstart, Rollenkarte, 1–10 Charakterkarten mit Bausteinen, Temperament und Vorschau, KI und Einstellungen (API-Schlüssel nur hier), Teilen per Datei / Link / QR-Aushang |
| Spielen | Avatar-Baukasten (Fell, Muster, Augen, Nase, 17 Extras, bewegte Hintergründe), Chat mit lokalem Modell / EU-API / Copy & Paste, Stopp / Hilfe, Röntgenblick, optionaler Timer |
| Lebendige Katze | Ihr Temperament prägt, wie sie sich bewegt; sie reagiert auf die Gruppe (schnurrt bei „Danke“, winkt bei „Hallo“); Stimmung als Text („😊 Fröhlich“, abschaltbar); nach dem Chat darf sie auf die Wiese im Footer umziehen |
| Workshop-Raum | Download als ZIP mit Start-Dateien für Windows, macOS und Linux, Offline-Version (PWA, installierbar), `tools/proxy.py` hält den API-Schlüssel auf dem Laptop der Leitung, Anleitung „Ollama im Schul-WLAN“ |
| Auswertung | Spiegel statt Note, A4-PDF mit Gruppenname und Wasser-/Strom-Schätzung; Chat (Markdown) und Avatar (SVG) speichern |
| Seiten | Über, Herunterladen & lokal nutzen, Welche KI?, Ollama im Schul-WLAN, Datenschutz, Barrierefreiheit, Credits |
| Qualität | Prüfungen in der CI: Barrierefreiheit (axe, WCAG 2.2 AA, Tag und Nacht), Zeilenlänge, Übersetzungen, JavaScript, Offline-Dateiliste, Browser-Test der Hauptwege |

### Ideen für später

- Vergleichsmodus: zwei Karten, dieselbe Frage, Antworten nebeneinander

## Lokal starten

👉 **[napchat als ZIP herunterladen](https://github.com/thedivingshellyfish/napchat/releases/latest/download/napchat.zip)**
(neueste geprüfte Version, siehe [Releases](https://github.com/thedivingshellyfish/napchat/releases)),
entpacken und die Start-Datei doppelklicken:
`start-napchat-windows.bat`, `start-napchat-mac.command` oder
`start-napchat-linux.sh`. Braucht nur Python 3. Oder im Terminal:

```bash
python3 tools/serve.py --open
```

Das Fenster zeigt beide Adressen: <http://localhost:8000> für diesen
Computer und `http://<WLAN-Adresse>:8000` für Tablets. Setup-Links
und QR-Codes nutzen dann von selbst die WLAN-Adresse. Anleitung für
Windows, macOS und Linux: Seite „Herunterladen & lokal nutzen“
(`content/de/pages/local.md`).

## Wie es gebaut ist

Reines HTML, CSS und JavaScript – kein Framework, zum Ausführen kein
Build-Schritt. Details: [docs/de/architektur.md](docs/de/architektur.md).

```text
index.html          die eine Seite
content/en|de/      alle Texte (Markdown): ui.md, methods/, pages/
js/                 eine Funktion pro Datei, nach Themen sortiert
scss/  → css/       Styles (css/main.css wird gebaut und mit eingecheckt)
tools/              Python-Helfer: ausliefern, CSS bauen, Prüfungen
docs/en|de/         Aufbau, Methoden-Review, Barrierefreiheit
design/             Entwurfs-Zeichnungen (lädt die Seite nicht)
```

## Entwickeln

```bash
pip install libsass             # einmalig, für den SCSS-Build
python3 tools/build_css.py      # SCSS → css/main.css
python3 tools/build_preload.py  # JS-Dateiliste in index.html
python3 tools/build_offline.py  # Dateiliste für die Offline-Version
node tests/smoke.cjs            # Browser-Test (Server läuft,
                                # einmalig npm install playwright)
python3 tools/check_lines.py    # höchstens 80 Zeichen pro Zeile
python3 tools/check_i18n.py     # alle Sprachen vollständig
```

Die Hausregeln stehen in [CONTRIBUTING.md](CONTRIBUTING.md) (Englisch).

## Methoden

1. **Die perfekte Queer-KI selbst bauen** – Workshop-Tag, 4,5 Std.
2. **Die Schnurr-KI** – 45 Min., Katzengeschichte zum Mitspielen:
   die Gruppe wird Wort für Wort zum Chatbot (Bearbeitung von
   „Menschliche KI“ von Daniel Aberl, JFF, CC BY 4.0)
3. **Drei Näpfe** – 30–45 Min., Katzengeschichte: die Gruppe wird
   Wort für Wort zur Schnurr-KI und spielt dieselbe Frage mit drei
   verschiedenen System Prompts („Näpfen“) (nach „Die perfekte
   Queer-KI selbst bauen“ und MEKO Neukölln, CC BY-NC-SA 4.0;
   Spielmechanik: „Menschliche KI“, JFF)
4. **Der Regenbogenkorb** – 30–45 Min., Katzengeschichte: wie
   Falschinformationen entstehen, obwohl eine Quelle da ist
5. **Wer hat die Katze gefüttert?** – 30–40 Min., Mini-Krimi ab 8:
   Eine KI rät, nach Mustern, und Hinweise ändern ihre Vermutung

Was wir gegenüber den Entwürfen geändert haben und warum:
[docs/de/methoden-review.md](docs/de/methoden-review.md).

## Rechtliches, Datenschutz, Ethik

napchat gehört zur [jellyqda](https://github.com/thedivingshellyfish/jellyqda)-Familie
und teilt deren
[Impressum](https://thedivingshellyfish.github.io/jellyqda/de/impressum/)
und [KI & Ethik](https://thedivingshellyfish.github.io/jellyqda/de/ethik/).
Die eigene Datenschutzseite von napchat erklärt, was auf dem Gerät
gespeichert wird.

## Lizenz

Code: [MIT](LICENSE). Texte und Zeichnungen: CC BY 4.0, sofern nicht
anders angegeben. „Die Schnurr-KI“ und „Der Regenbogenkorb“ sind
Bearbeitungen von „Menschliche KI“ von Daniel Aberl (JFF, CC BY 4.0),
ebenfalls CC BY 4.0. Ausnahme: „Die perfekte Queer-KI selbst bauen“
und „Drei Näpfe“ (`content/*/methods/build-your-bot.md`,
`purr-bowls.md`, `content/*/setups/purr-bowls.json`) beruhen auf einem
Konzept von [MEKO Neukölln](https://meko-neukoelln.de/) und stehen
unter CC BY-NC-SA 4.0. Details: Seite „Credits & Lizenz“. Katzen-Stil
inspiriert von
[musfirarusdi_ auf Pixabay](https://pixabay.com/users/musfirarusdi_-28087559/);
alle Zeichnungen sind eigener SVG-Code von napchat.
