---
title: Welche KI?
---

# Welche KI? Ein Datenschutz-Wegweiser

Im [Creator](#/creator) wählst du, wie die Bots sprechen. Diese Seite hilft dir bei der Entscheidung – mit Blick auf den Datenschutz.

**Zwei Wege:** Der **eingebaute Chat** spricht direkt mit einem lokalen Modell oder einem Anbieter, den du im Creator wählst (Schritt 4 „KI und Einstellungen“). Oder **Copy & Paste**: Jede Gruppe kopiert die Bot-Anweisung ihrer Karte in eine Chat-App.

## Von stark bis schwach beim Datenschutz

napchat spricht das weit verbreitete „OpenAI-kompatible“ Chat-Format (`/v1/chat/completions`). Die meisten lokalen Programme und viele EU-Anbieter verstehen es – eine Verbindung passt also für alle.

*Stand: Dezember 2026. Bedingungen ändern sich – bitte vor einem Workshop selbst prüfen.*

| Stufe | Möglichkeit | Schlüssel nötig? | Gut zu wissen |
| --- | --- | --- | --- |
| 1 – am stärksten | **Lokal auf dem Gerät** – Ollama, LM Studio, llama.cpp, Jan | nein | Nichts verlässt das Gerät. Braucht einen recht starken Computer. |
| 2 | **Lokal im eigenen Netz** – ein Laptop oder Schulserver mit Ollama für alle Geräte | nein | Der Chat bleibt im Raum. napchat vom selben Laptop ausliefern (siehe unten). |
| 3 | **KI-Dienst deiner Einrichtung** – z. B. Hochschuldienste wie GWDG / KISSKI Chat AI | je nachdem | Oft mit Auftragsverarbeitungsvertrag über deine Einrichtung. |
| 4 | **EU-Anbieter** – z. B. Mistral AI (Frankreich), Scaleway (Frankreich), IONOS (Deutschland), OVHcloud (Frankreich), Infomaniak (Schweiz) | ja | Prüfen: kein Training mit deinen Daten, Speicherort, Auftragsverarbeitungsvertrag, Speicherdauer. Bei Mistral den Tarif prüfen: Kostenlose und bezahlte Tarife können sich beim Training unterscheiden. |
| 5 | **API von US-Anbietern** – z. B. OpenAI, Anthropic, Google | ja | API-Daten werden meist nicht zum Training genutzt, aber in den USA verarbeitet. |
| 6 – am schwächsten | **Copy & Paste** in eine kostenlose Chat-App | nein | Ohne Einrichtung, aber Chats werden womöglich gespeichert und zum Training genutzt. Nur mit erfundenen Daten. |

### Fragen an jeden Anbieter

- Werden die Daten zum Trainieren genutzt? Kann ich das abschalten?
- Wo werden die Daten verarbeitet und gespeichert – in der EU?
- Wie lange werden Chats aufbewahrt? Ist „Zero Data Retention“ möglich?
- Gibt es einen Auftragsverarbeitungsvertrag (DSGVO Art. 28)?
- Gibt es Altersgrenzen für Nutzende?

### Sicher mit dem API-Schlüssel umgehen

- Einen **eigenen Projekt-Schlüssel** mit **Ausgabenlimit** nur für den Workshop anlegen. Danach löschen.
- Den Schlüssel einmal im Creator eintragen (Schritt 4 „KI und Einstellungen“). Alle Chats auf diesem Gerät nutzen ihn. Er bleibt nur in diesem Browser-Tab und kommt nie in einen Export, Link oder QR-Code.
- Noch besser: Der kleine **napchat-Proxy** (`tools/proxy.py`) auf dem Laptop der Leitung hält den Schlüssel, sodass er nie auf die Workshop-Geräte kommt. Im Creator dann KI „napchat proxy“ wählen. Anleitung: [Ollama im Schul-WLAN](#/page/school-network).

## Lokale Modelle: drei Dinge, die man wissen sollte

1. **Gemischte Inhalte:** Eine Seite auf `https://` (GitHub Pages) darf mit `http://localhost` sprechen, aber nicht mit `http://192.168.…` im eigenen Netz. Lösung: napchat selbst auf dem Laptop starten mit `python3 tools/serve.py`. Die Geräte öffnen dann `http://<laptop>:8000`, und Seite und Modell nutzen beide einfaches http.
2. **Browser-Freigabe (CORS):** Ollama muss der Seite erlauben, mit ihm zu sprechen. Starte es mit `OLLAMA_ORIGINS=*` (oder der genauen Adresse deines napchat). LM Studio hat dafür einen CORS-Schalter in den Server-Einstellungen. Manche Browser fragen außerdem um Erlaubnis, Geräte im lokalen Netz zu erreichen.
3. **Modellgröße:** Kleine Modelle (1–4 Milliarden Parameter) laufen auf vielen Laptops, sind aber im Deutschen schwächer. Bot-Anweisungen vorher testen.

Schritt für Schritt, zum Ausdrucken: **[Ollama im Schul-WLAN](#/page/school-network)**.

Ein Modell, das **im Browser** läuft (WebLLM), braucht weder Schlüssel noch Server, lädt aber pro Gerät 1–2 GB von einem externen Server. Das schauen wir uns später als Experiment an.
