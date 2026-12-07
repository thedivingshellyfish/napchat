---
title: Datenschutz
---

# Datenschutz

**Kurz gesagt: napchat läuft in deinem Browser und trackt nichts.** Keine Cookies, keine Statistik-Tools, keine Werbung, keine externen Schriften oder Skripte.

Das rechtlich verbindliche Impressum und die Datenschutzerklärung für alle Projekte der jellyqda-Familie stehen auf der [jellyqda-Website](https://thedivingshellyfish.github.io/jellyqda/de/impressum/). Diese Seite erklärt, was napchat selbst tut.

## Was napchat speichert – nur auf deinem Gerät

napchat nutzt den lokalen Speicher des Browsers (`localStorage`) für wenige Einstellungen. Sie verlassen dein Gerät nie.

| Schlüssel | Was es ist | Wozu |
| --- | --- | --- |
| `napchat.lang` | deine Sprache (en / de) | damit die Seite beim nächsten Mal deine Sprache spricht |
| `napchat.theme` | Tag- oder Nacht-Look | damit der Look so bleibt, wie du ihn gewählt hast |
| `napchat.motion` | Animationen an oder pausiert | damit pausierte Animationen pausiert bleiben |
| `napchat.moodText` | Stimmung der Katze als Text an oder aus | damit der Schalter im Chat so bleibt |
| `napchat.config` | dein Workshop-Setup aus dem Creator (Karten, Einstellungen, Look, ggf. ein Hintergrundbild) | damit das Setup auf diesem Gerät bereit ist |

Du kannst diese Einträge jederzeit in den Browser-Einstellungen löschen (Website-Daten). Oder nutze den Knopf **„Alles auf diesem Gerät löschen“** am Ende des [Creators](#/creator) – wichtig für geteilte Workshop-Geräte.

Ein Setup, das du **als Link teilst**, steckt im Teil der Adresse nach `#`. Diesen Teil schicken Browser nie an einen Server. Ein Hintergrundbild ist nicht Teil des Links.

Diese Einträge sind für Funktionen, die du selbst wählst, unbedingt nötig. Dafür braucht es kein Einwilligungs-Banner, und niemand kann dich damit verfolgen.

### Nur für diesen Browser-Tab

Avatare und Chats liegen im `sessionStorage`. Wer den Tab schließt, löscht sie.

| Schlüssel | Was es ist |
| --- | --- |
| `napchat.avatar.<n>` | die Katze, die eine Gruppe für Karte n gestaltet hat |
| `napchat.chat.<n>` | der Chat zu Karte n |
| `napchat.step.<n>` | ob Karte n bei „Avatar“ oder „Chat“ ist |
| `napchat.apikey` | der API-Schlüssel, falls eingegeben – wird nie exportiert |
| `napchat.meadow` | welche Katzen nach dem Chat auf die Wiese im Footer gezogen sind |

### Offline-Kopie

Damit napchat im Workshop-Raum auch ohne Internet läuft, legt der Browser eine Kopie der napchat-Dateien an (Seite, Texte, Bilder – ein „Service Worker“ im `Cache Storage`). Das passiert nur auf https-Seiten und auf `localhost`. In der Kopie liegen **keine Chats, keine Setups und kein API-Schlüssel**: Chats mit einer KI gehen immer direkt an die KI. Du kannst die Kopie in den Browser-Einstellungen löschen (Website-Daten).

## Hosting

napchat liegt auf **GitHub Pages**. Wenn du die Seite öffnest, bekommt GitHub technische Daten wie deine IP-Adresse – wie bei jeder Website. napchat hat auf diese Daten keinen Zugriff. Details: [Datenschutzerklärung von GitHub](https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement).

**Noch privater:** Du kannst napchat als lokale Kopie ganz ohne Internet nutzen (`python3 tools/serve.py`, siehe README).

## Chatten mit einer KI

**Was im Chat getippt wird, geht an die KI, die du auswählst.** Bei Copy & Paste ist das die Chat-App, in die ihr die Bot-Anweisung kopiert.

- Mit einem **lokalen Modell** (z. B. Ollama auf dem Workshop-Laptop) bleibt der Chat im Raum.
- Mit einem **Online-Anbieter** (z. B. Mistral AI) geht der Chat an diese Firma. Es gilt deren Datenschutzerklärung.
- napchat hat **keinen eigenen Server**: Der Browser spricht direkt mit der KI.
- Der **API-Schlüssel** bleibt im Browser-Tab und kommt nie in exportierte Dateien oder Links.
- Gespeicherte Chats (Markdown) und Avatare (SVG) landen als Download auf deinem Gerät – nichts wird hochgeladen.

Die Seite [Welche KI?](#/page/ai-guide) zeigt datenschutzfreundliche Möglichkeiten, von stark bis schwach. In allen Methoden chatten alle als fiktive Figur – **bitte nie echte persönliche Daten eintippen.**
