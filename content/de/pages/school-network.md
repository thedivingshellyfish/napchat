---
title: Ollama im Schul-WLAN
---

# Ollama im Schul-WLAN – eine Seite zum Ausdrucken

Ein KI-Modell läuft auf **einem Laptop der Leitung**. Die Tablets der Gruppen chatten über das WLAN mit diesem Laptop. Kein Chat verlässt den Raum, niemand braucht einen API-Schlüssel.

## Was ihr braucht

- Einen Laptop mit mindestens **8 GB Arbeitsspeicher** (besser 16 GB), Python 3 und [Ollama](https://ollama.com).
- Ein WLAN, in dem sich die Geräte gegenseitig erreichen. Viele Schul- und Gäste-WLANs trennen Geräte voneinander („Client-Isolation“). Dann hilft ein eigener kleiner Router oder der Hotspot des Laptops.
- napchat als Ordner auf dem Laptop (von GitHub herunterladen).

## Am Tag davor (mit Internet)

1. Ollama installieren und ein Modell laden, zum Beispiel:
   `ollama pull llama3.2`
2. Kurz testen: `ollama run llama3.2` – eine Frage stellen, mit `/bye` beenden.
3. Im napchat-Creator das Setup vorbereiten und die Bot-Anweisungen mit dem Modell ausprobieren. Kleine Modelle sind im Deutschen schwächer.

## Im Workshop-Raum (ohne Internet)

1. **Ollama für das Netz öffnen.** Ollama hört sonst nur auf den Laptop selbst. Im Terminal:
   - macOS / Linux: `OLLAMA_HOST=0.0.0.0 OLLAMA_ORIGINS=* ollama serve`
   - Windows (PowerShell): `$env:OLLAMA_HOST="0.0.0.0"; $env:OLLAMA_ORIGINS="*"; ollama serve`

   Läuft Ollama schon als App im Hintergrund, die App vorher beenden.
2. **napchat starten:** Start-Datei im napchat-Ordner doppelklicken oder `python3 tools/serve.py` – siehe [Herunterladen & lokal nutzen](#/page/local).
3. **Adresse des Laptops:** zeigt das Startfenster unter „Tablets in the same Wi-Fi“, zum Beispiel `http://192.168.0.23:8000`.
4. **Im Creator, Schritt 4:** Meist findet napchat Ollama von selbst – dann einfach **„Ollama übernehmen“** klicken. Sonst von Hand: KI „Ollama“, Adresse `http://192.168.0.23:11434/v1` (eure Adresse einsetzen), Modell `llama3.2`. Sagt der Hinweis „nur für ihn selbst“, wurde Ollama ohne `OLLAMA_HOST=0.0.0.0` gestartet (Schritt 1).
5. **Tablets:** im Browser `http://192.168.0.23:8000` öffnen und das Setup laden – per Datei, Link oder QR-Code.

## Warum nicht über GitHub Pages?

Eine Seite auf `https://` darf nicht mit einer einfachen `http://`-Adresse im eigenen Netz sprechen („gemischte Inhalte“). Deshalb öffnen die Tablets napchat direkt vom Laptop. Dann nutzen Seite und Modell beide http, und alles bleibt im Raum.

## Ganz ohne Laptop-Server: die Offline-Version

Öffnet napchat einmal mit Internet auf <https://thedivingshellyfish.github.io/napchat/>. Der Browser behält dann eine Kopie, auf Wunsch auch als App auf dem Startbildschirm („Installieren“ oder „Zum Home-Bildschirm“). Ohne Internet laufen danach: Methoden, Creator, Avatar-Baukasten, Auswertung und Copy & Paste. **Der eingebaute Chat braucht eine erreichbare KI** – wegen der gemischten Inhalte (siehe oben) klappt Ollama im WLAN nur, wenn die Tablets napchat vom Laptop öffnen.

## Wenn es klemmt

- **Zuerst:** im Creator, Schritt 4, auf **„Verbindung testen“** klicken. napchat sagt dann in klaren Worten, was fehlt – und schlägt die Modelle vor, die Ollama hat.
- **„Die KI war nicht erreichbar“:** Läuft `ollama serve` mit `OLLAMA_HOST=0.0.0.0`? Stimmt die Adresse? Blockiert die Firewall des Laptops die Ports 8000 und 11434?
- **Antwort kommt, aber langsam:** ein kleineres Modell nehmen (zum Beispiel `llama3.2:1b`) oder weniger Gruppen gleichzeitig chatten lassen. Die Antworten erscheinen Wort für Wort – so sieht man gleich, dass etwas kommt.
- **Mehrere Gruppen warten aufeinander:** Ollama beantwortet je nach Version und Arbeitsspeicher nur wenige Chats gleichzeitig. Mit `OLLAMA_NUM_PARALLEL=4` vor `ollama serve` (Windows: `$env:OLLAMA_NUM_PARALLEL="4"`) schreibt es für bis zu vier Gruppen zugleich – jede Antwort wird dann etwas langsamer und braucht mehr Arbeitsspeicher. Bei 8 GB lieber 2.
- **Browser fragt nach „Geräten im lokalen Netzwerk“:** erlauben.

## Mit einem EU-Anbieter statt Ollama

Wer ein Modell bei einem Anbieter nutzt, kann den API-Schlüssel ebenfalls auf dem Laptop lassen – mit dem kleinen **napchat-Proxy**:

1. Im Terminal: `python3 tools/proxy.py https://api.mistral.ai/v1` – den Schlüssel verdeckt eintippen.
2. Der Proxy zeigt einen **Raum-Code** und die ganze Adresse, zum Beispiel `http://192.168.0.23:8787/katze-7k3m/v1`.
3. Im Creator, Schritt 4: KI „napchat proxy“, genau diese Adresse, Modell zum Beispiel `mistral-small-latest`. Adresse und Raum-Code kommen mit dem Setup (Datei, Link, QR-Code) auf die Tablets.

Ohne den richtigen Raum-Code antwortet der Proxy nicht – so können andere im WLAN und fremde Websites nicht auf euren Schlüssel chatten. Soll der Code nach einem Neustart gleich bleiben (alte QR-Codes gelten weiter), startet den Proxy mit `NAPCHAT_ROOM=katze-7k3m python3 tools/proxy.py …`.

Der Proxy gibt nur Chats weiter – höchstens 10 pro Minute je Gerät und 30 pro Minute insgesamt, höchstens 20 Verbindungen gleichzeitig, jede Antwort höchstens etwa 600 Tokens (ein paar Absätze) – und nichts sonst. Jedes Gerät im selben Netz kann ihn erreichen; nur der Raum-Code hält andere fern. Deshalb nur im Workshop-Netz nutzen, nicht im Café oder in einem offenen WLAN. Beim Beenden (Strg+C) sagt er, wie viele Chats er weitergegeben hat. Einen Projekt-Schlüssel mit Ausgabenlimit nutzen und nach dem Workshop löschen. Hier verlassen die Chats den Raum – nur ausgedachte Angaben verwenden.
