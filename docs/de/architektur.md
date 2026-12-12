# Aufbau (Architektur)

> 🌐 [English](../en/architecture.md) · **Deutsch**

napchat ist **eine HTML-Seite** mit einfachen JavaScript-Modulen. Kein
Framework, kein Bundler, kein Servercode. So bleibt es leicht zu lesen,
leicht auf GitHub Pages zu stellen und läuft auch offline.

## Das große Bild

```text
index.html ── lädt css/main.css und js/app/main.js
   │
   ├── js/app/main.js        Start: Texte → Look → Deko → Seite
   ├── js/i18n/              Sprachen: ui.md laden, übersetzen, wechseln
   ├── js/router/            der Teil nach „#“ bestimmt die Seite
   ├── js/views/             jede Seite ist eine Funktion, die HTML liefert
   ├── js/markdown/          kleiner, sicherer Markdown-Renderer
   ├── js/scene/             Himmel (Wolken, Sterne), Wiese (Katzen, Qualle)
   ├── js/cat/               Katzen-Zeichnungen als SVG, in Teilen
   ├── js/live/              lebendiger Avatar: blinzeln, schauen, schnurren
   ├── js/report/            Auswertung: zählen, Fußabdruck, drucken
   ├── js/theme/             Tag/Nacht, Animationen pausieren
   └── js/util/              kleine Helfer (Speicher, Laden, Ansagen)
```

## Regeln im Code

- **Eine Funktion pro Datei.** Der Dateiname ist der Funktionsname.
  Listen mit Einstellungen (z. B. `app/methods.js`) sind ebenfalls je
  eine Datei.
- **Höchstens 80 Zeichen pro Zeile**, geprüft mit `tools/check_lines.py`.
- **Jede Datei beginnt mit einem Kommentar** in einfacher Sprache.

## Seiten und Adressen

| Adresse | zeigt | Funktion |
| --- | --- | --- |
| `#/` | Startseite | `views/viewHome.js` |
| `#/methods` | Startseite, springt zu den Methoden | `views/viewHome.js` |
| `#/method/<id>` | eine Methode | `views/viewMethod.js` |
| `#/method/<id>/<abschnitt>` | … und springt zu einem Abschnitt | |
| `#/page/<id>` | eine Textseite | `views/viewPage.js` |
| `#/preset/<id>` | lädt ein fertiges Setup | `play/viewPreset.js` |

Nur ids aus `app/methods.js` und `app/pages.js` können geladen werden.

## Texte

- **Oberflächentexte:** `content/<sprache>/ui.md`, je Zeile
  `- schlüssel: Text`. `t("schlüssel")` liefert den Text in der aktuellen
  Sprache, sonst Englisch, sonst den Schlüssel.
- **Lange Texte:** `content/<sprache>/methods/*.md` und `pages/*.md`, mit
  einem kleinen Infoblock („Front Matter“) oben. Methoden haben dazu
  `teaser`, `icon` und `color` für die Galerie auf der Startseite.
- Fehlt eine Übersetzung, erscheint der englische Text mit einem Hinweis.

## Sicherheit des Markdown-Renderers

Jeder Text wird zuerst maskiert. Nur wenige Formate werden zu HTML
(Überschriften, Listen, Tabellen, Zitate, Code, fett, kursiv, Links).
Links mit anderen Schemata als http, https und mailto (z. B.
`javascript:`) werden zu `#`. Das ist wichtig für Runde 2, wenn Configs
importiert werden.

Eine zweite Mauer: `index.html` setzt eine Content Security Policy. Nur
napchats eigene Skriptdateien laufen – kein Inline-Code, kein `onclick`,
kein `eval` –, so könnte selbst Text, der unmaskiert durchrutscht,
nichts ausführen. Bilder nur von napchat oder als `data:` (eigenes
Hintergrundbild). `connect-src` bleibt für http und https offen: Die KI
kann auf dem Laptop, im WLAN oder bei einem EU-Anbieter laufen.
Style-Attribute sind erlaubt, weil die Zeichnungen damit ihre Farben
setzen. Neuer Code darf keine Inline-Skripte brauchen; der Smoke-Test
schlägt bei jedem CSP-Verstoß fehl (er erscheint als Konsolenfehler).

## Schritt-für-Schritt-Anleitungen in Seiten

Seiten können ein paar zusätzliche Blöcke enthalten, geschrieben als
`:::name … :::` (`js/markdown/takeContainer.js`, verschachtelbar). Sie
sind für die eigenen Seiten in `content/`; ihr Text wird wie jeder
andere maskiert.

- `:::guides` mit mehreren `:::guide <id> <icon> <name>`: Reiter, je
  System einer (`renderGuides.js`). `js/views/guessOs.js` wählt das
  System des Besuchs vor; die Wahl bleibt für die Sitzung.
- `:::guide`: jedes `### ` beginnt eine Schritt-Karte in einer
  Galerie, die seitwärts wechselt, mit Pfeilen, Punkten und „Schritt 2
  von 6“ (`renderGuide.js`, bewegt von `js/views/bindGuides.js`; ohne
  Bewegung, wenn reduzierte Bewegung gewünscht ist).
- `:::window <titel>`: ein gezeichnetes Dialogfenster
  (`renderMock.js`). `[[Knopf]]` ist ein gezeichneter Knopf,
  `[[!Knopf]]` der zum Klicken, mit Zeigehand (`renderInline.js`).
- `:::problem <titel>`: eine Karte zum Aufklappen (`details`) mit
  Ursache und Lösung (`renderProblem.js`).
- `:::cut <titel>`: Karten zum Ausschneiden, ein Listenpunkt = eine
  Karte mit gestrichelter Schnittlinie (`renderCutCards.js`).
- `:::poster` (oder `:::poster page`): ein gerahmter Aushang; mit
  `page` füllt er auf Papier eine ganze Seite (`renderPoster.js`).
- `:::newpage` mit `:::` direkt danach: Auf Papier beginnt hier eine
  neue Seite, z. B. ein zweites Blatt (`renderPageBreak.js`).
- Ein ```` ```terminal ````-Codeblock sieht aus wie ein Terminalfenster.
Beim Drucken stehen alle Schritte und Problem-Karten untereinander.
Das Drucklayout (`scss/_print.scss`): A4, Seitenzahl unten rechts
(„1 / 2“, in Chrome, Edge und Safari), kompakte Schrift, helle
Farbflächen für Überschriften und Kästen; Kästen, Tabellen und
Karten werden nicht mitten durchgeschnitten.

## Deko und Barrierefreiheit

- Himmel und Wiese zeichnet JavaScript. Reine Deko ist `aria-hidden`;
  die klickbaren Katzen sind echte Buttons mit Namen.
- Tag- und Nachtversion sind beide in der Seite; CSS versteckt die
  unpassende (`.day-only`, `.night-only`). Verstecktes ist nicht
  fokussierbar.
- `.motion-paused` am `<html>` hält alle Animationen an.

## Styles

`scss/main.scss` bindet kleine Teile ein (`_tokens`, `_header`, …).
`tools/build_css.py` baut `css/main.css`; die Datei wird eingecheckt,
damit die Seite ohne Build läuft. Alle Farben sind CSS-Variablen in
`_tokens.scss`, mit einem dunklen Satz für `[data-theme="dark"]`.

## Schneller Start

- Eine Funktion pro Datei heißt: etwa 200 kleine JavaScript-Dateien.
  Damit der Browser sie nicht nacheinander findet, listet
  `tools/build_preload.py` alle in `index.html` (`modulepreload`); die
  CI prüft, dass die Liste aktuell ist.
- `js/app/earlyStart.js` ist ein winziges klassisches Skript, das vor
  dem ersten Bild läuft: Es setzt Tag/Nacht, pausierte Animationen
  und die Sprache aus der gespeicherten Wahl und versteckt die
  Menü-Wörter, bis sie übersetzt sind. Kein weißes Aufblitzen, keine
  englischen Wörter.
- Dauert der Start trotzdem länger als eine halbe Sekunde, steht da
  „napchat wacht auf …“.

## Speicher

Nur `localStorage`, Schlüssel mit `napchat.` davor (siehe
Datenschutzseite). Helfer: `util/storageGet.js`, `util/storageSet.js`.

## Setup (Config)

Ein Setup ist ein JSON-Objekt (`config/makeEmptyConfig.js`,
Schema-Version `napchat: 1`). Alles, was hereinkommt – Datei, Link,
Vorlage –, geht durch `config/validateConfig.js`: nur bekannte Felder,
auf eine Höchstlänge gekürzt, Farben und Hintergründe aus festen Listen,
Bilder nur als geprüfte `data:image/…`-URLs, Adressen nur http/https.
Der API-Schlüssel ist nie Teil eines Setups. Die Methode ist fest
eingestellt: `app/methods.js` listet die eine fertige Methode.

Neue Adressen: `#/creator`, `#/try` (mit Look-Panel), `#/play`,
`#/play/<n>`, `#/load/<setup>`. Seiten mit Formularen geben eine
`bind`-Funktion zurück, die `router/renderRoute.js` aufruft.

## Avatar und Chat (Runde 3)

- `js/avatar/` – Daten (`avatarParts.js`, `itemShapes.js`), Zeichnung
  (`drawAvatar.js` nutzt `js/cat/`), Baukasten (`avatarStudio.js`,
  `bindStudio.js`, `bindDrag.js`), Timer. Jedes Ziehen geht auch mit
  Pfeiltasten und Knöpfen (WCAG 2.5.7).
- `js/chat/` – `sendChat.js` ist die eine Verbindung für das
  OpenAI-kompatible Format. Im Chat holt sie die Antwort Wort für Wort
  (`stream: true`, gelesen von `readStream.js`); eine KI, die alles
  auf einmal schickt, geht auch. Solange die Antwort wächst, ist der
  Chatverlauf `aria-busy`: Screenreader lesen sie einmal, wenn sie
  ganz ist. „Antwort stoppen“ (oder Escape, oder „Stopp / Hilfe“)
  bricht sie über ein AbortSignal ab; was schon kam, bleibt und endet
  mit „ …“. Der Chat fragt höchstens 400 Tokens an (`max_tokens`).
  `listModels.js` fragt einen Server nach
  seinen Modellen (`/v1/models`); `guessMood.js` wählt das Gesicht des
  Avatars über Wortlisten in `ui.md`.
- `js/live/` – macht einen Avatar lebendig (`makeAlive.js`): er
  atmet, blinzelt, schaut zum Mauszeiger oder zum Textfeld, denkt
  nach, während die KI antwortet, zeigt die Stimmung mit einer
  Bewegung, schnurrt beim Streicheln (ein echter Knopf) und schläft
  nach 45 s ohne Eingabe ein. Die sitzende Katze
  (`cat/drawCatSit.js`) besteht aus Gruppen mit Gelenken: Schwanz,
  Körper, Kopf, zwei Vorderbeine mit Pfoten. `live/liveActs.js`
  listet die Bewegungen (springen, winken, treteln, putzen, gähnen,
  wedeln, Kopf schief, hängen lassen) plus die Zustände liegen und
  schlafen; jede Bewegung ist eine CSS-Klasse `act-<id>`
  (`scss/_live.scss`). Alles stoppt mit dem Pause-Knopf.
- Der Baukasten (`avatarStudio.js`) hat vier Reiter (`studioTabs.js`,
  `bindTabs.js`): Aussehen (`studioForm.js`, Farbpunkte in
  `dotSwatches.js`), Extras, Hintergrund (`bgPicker.js`) und Bewegen.
  `drawBackground.js` zeichnet die bewegten Szenen hinter der Katze
  (`scss/_avatar-bg.scss`); `avatar.bg` wird mit dem Avatar gespeichert.
- Schutz und Transparenz im Chat: `chat/helpDialog.js` (Stopp / Hilfe,
  ein `<dialog>` mit den Anlaufstellen) und `chat/xrayBox.js` (die
  versteckte Bot-Anweisung, zugeklappt, in Chat und Auswertung).
- Avatare, Chats und API-Schlüssel liegen nur im `sessionStorage`.

## Creator

- `creator/viewCreator.js` zeigt fünf Schritte (`creatorSteps.js`):
  Start, Rolle, Karten, KI & Einstellungen, Teilen. Die Liste links
  (`creatorNav.js`, mit Kurzfassung je Schritt) und „Zurück / Weiter“
  (`stepPanel.js`) öffnen immer einen Schritt (`bindSteps.js`); alle
  Schritte bleiben ein Formular, Speichern liest also jedes Feld.
- KI & Einstellungen: „Verbindung testen“ (`bindAiTest.js`,
  `testConnection.js`) prüft die Adresse (Raum-Code beim Proxy:
  `proxyLacksRoom.js`; https-Seite und http-Adresse im WLAN:
  `blockedByPage.js`), fragt nach den Modellen und schickt einen
  winzigen Chat. Fehler kommen als klarer Rat je KI zurück
  (UI-Schlüssel `test.*`); das Modellfeld schlägt dann die Modelle
  des Servers vor (`<datalist>`). Für eine lokale KI auf einer
  https-Seite zeigt `needsLocalStart.js` den Weg zu „Herunterladen &
  lokal nutzen“. Läuft napchat vom Laptop (http), fragt
  `findOllama.js` still die eigenen Adressen des Laptops nach Ollama
  (erst die WLAN-Adresse aus `lan.json`, dann localhost, Port 11434);
  `bindAiFind.js` bietet „Ollama übernehmen“ an (Texte `find.*`). Von
  https aus wird nichts gefragt.
- Karten: Farbpunkte, Bausteine für die Anweisung
  (`promptSnippets.js`, Texte in `ui.md`), „So liest die KI diese
  Karte“ (`buildSystemPrompt`), kopieren und entfernen (`bindCards.js`).
- Teilen: Datei, Link, QR-Code (`bindQr.js`, `qrDialog.js`: groß
  zeigen und als einseitiger Aushang drucken). Ein unverändertes
  fertiges Setup wird als `#/preset/<id>` geteilt
  (`config/matchPreset.js`) – das gibt einen kleinen QR-Code.

## Auswertung und fertige Setups

- `js/report/` – die Auswertung nach dem Chat (Einstellung
  „Auswertung“). `chatStats.js` zählt Wörter, Fragen, Schmeichel-Wörter
  und die häufigsten Wörter (Wortlisten in `ui.md`, aktuelle Sprache
  plus Englisch). `footprint.js` enthält die Schätzung für Wasser und
  Strom pro Antwort als Spanne, mit Quellen; die Seite zeigt sie als
  grobe Vergleiche. Gruppenname, Checkliste und Notizen bleiben im
  `sessionStorage`. „Drucken / PDF“ nutzt das Druck-CSS
  (`scss/_report.scss`), auf Wunsch mit Chat.
- `content/<sprache>/setups/<id>.json` – fertige Setups (Rollenkarte,
  Charakterkarten, Einstellungen), gelistet in `app/setups.js`. Es sind
  normale napchat-Dateien, geprüft mit `validateConfig`. Ein Setup
  heißt wie seine Methode (z. B. `purr-bowls`): Deren Karte bietet es
  dann an. Alte Namen funktionieren weiter (`SETUP_ALIASES`).

## Helfer in tools/

- `serve.py` – napchat auf dem eigenen Computer ausliefern, ohne
  Internet; Tablets im selben Netz können es öffnen. Hört auf IPv4
  und IPv6 (damit „localhost“ überall klappt), zeigt die Adresse für
  diesen Computer und für Tablets, öffnet mit `--open` den Browser.
  Beantwortet `/lan.json` mit der WLAN-Adresse: `js/util/lanAddress.js`
  fragt nur, wenn die Seite auf localhost läuft, und `shareLink`
  setzt diese Adresse dann in Setup-Links und QR-Codes ein.
  Die Start-Dateien `start-napchat-windows.bat`, `…-mac.command` und
  `…-linux.sh` im Hauptordner starten `serve.py --open`
  (Doppelklick). `.gitattributes` hält Windows-Zeilenenden für die
  `.bat`, auch im ZIP-Download von GitHub. Anleitung: Seite
  „Herunterladen & lokal nutzen“ (`content/*/pages/local.md`).
- `lan_address.py` – die WLAN-Adresse des Computers (für `serve.py`
  und `proxy.py`).
- `proxy.py` – optionaler lokaler Proxy, der den API-Schlüssel auf dem
  Laptop der Leitung hält. Gibt nur
  `POST /<raum>/v1/chat/completions` mit dem richtigen Raum-Code
  weiter (zufällig beim Start oder aus `NAPCHAT_ROOM`), höchstens
  64 KB, 10 Chats pro Minute je Gerät und 30 insgesamt. Getestet in `tests/test_proxy.py`. Anleitung: Seite
  „Ollama im Schul-WLAN“ (`content/*/pages/school-network.md`).
- `build_offline.py` – schreibt die Dateiliste und eine Version
  (Fingerabdruck aller Dateien) in `sw.js`, den Service Worker der
  Offline-Version. Er fragt zuerst das Netz, sonst seine Kopie; nur
  napchats eigene Dateien, nie Chats. Angemeldet von
  `js/app/initOffline.js` auf https und localhost; das App-Manifest
  ist `manifest.webmanifest`.
- `build_css.py`, `build_preload.py`, `check_lines.py`,
  `check_i18n.py` – Bauen und Prüfen (laufen auch in der CI).
- `prepare_release.py` – prüft, ob Tag, `js/app/version.js` und
  `CHANGELOG.md` zusammenpassen, und schreibt die Release-Notizen;
  genutzt von `.github/workflows/release.yml`, das für einen Tag `v…`
  `napchat.zip` baut (siehe CONTRIBUTING, „Making a release“). Der
  Footer zeigt die Version.

## Tests

- `tests/smoke.cjs` geht die Hauptwege in einem echten Browser durch
  und lässt axe-core (WCAG 2.2 A und AA) über die Hauptseiten laufen,
  im Tag- und im Nacht-Look. axe wird nur für den Test installiert.
- `tests/test_proxy.py` testet den Proxy mit einem nachgebauten
  Anbieter, `tests/test_serve.py`, dass serve.py nur die Seite
  ausliefert.
- `tests/unit/*.test.mjs` testen kleine Teile ohne Browser
  (`node --test`): Setup-Prüfung, sichere Links und Markdown, das
  Lesen der Wort-für-Wort-Antwort, den gekürzten Chatverlauf und den
  API-Schlüssel je Adresse.
