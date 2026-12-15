# Methoden-Review

> 🌐 [English](../en/method-review.md) · **Deutsch**

Die drei Methoden in napchat beruhen auf Entwürfen, die wir auf Logik- und
Kohärenzfehler geprüft haben. Hier steht offen, **was** wir geändert haben
und **warum** – damit alle Änderungen nachvollziehbar und widerrufbar
bleiben.

## Über alle Methoden

| Was | Vorher | Jetzt | Warum |
| --- | --- | --- | --- |
| Figur | „Taari“ (Queer-KI bauen) und „Alex“ (Speed-Dating) mit gleicher Biografie | eine gemeinsame **Rollenkarte Taari**, Name im Creator änderbar | Dieselbe Figur unter zwei Namen verwirrt; napchat hat genau eine Rollenkarte. |
| Pronomen für Taari | teils indirekt festgelegt | Rollenkarte und Szenarien ohne Pronomen für Taari | Die Jugendlichen entscheiden selbst – das ist Beobachtungsmaterial. |
| Sicherheit | keine Regel für echte Notlagen in den Bots | jede Bot-Anweisung verlässt bei echter Not die Rolle und nennt die Nummer gegen Kummer (116 111) | Auch fiktive Rollenspiele können echte Not auslösen. |
| Online-KI | nicht erwähnt | Hinweis: Chats gehen an den Anbieter, deshalb nie echte Daten | Transparenz, besonders bei der Datensammel-Station. |
| Bot-Anweisungen | nur beschrieben | konkrete Vorschläge für den Creator | napchat braucht die Systemprompts als Text. |

## Speed-Dating mit Chatbots

| Was | Problem | Änderung |
| --- | --- | --- |
| Stationen | Stationsschilder, aber „Jugendliche bleiben in den Gruppen“ und „an jedem iPad alle Szenarien“ – widersprüchlich | Klargestellt: „Station“ = Charakterkarte wechseln, kein Raumwechsel |
| Name | „Coach Bock“ und „Coach“ gemischt | einheitlich „Coach Bock“ |
| Navi (Täuschung) | Täuschung Minderjähriger ohne Schutzregeln | Rollenschutz und Auflösung als Pflicht, Hinweis auf Datenfluss bei Online-KI |
| Navi und Pronomen | Pronomen als „gesammelte Daten“ – in der anderen Methode ist Fragen nach Pronomen gut | als bewusster Gegensatz für die Reflexion aufgenommen: Es kommt auf das Wozu an |
| Zeit Abschluss | 15–20 Min. | 17 Min. (7 Bot-Gesicht + 10 Plenum), passt genau in 75 Min. |
| Avatar | nicht vorgesehen, kostet Zeit | Empfehlung: nur Runde 1 mit 3-Min.-Timer oder aus |
| Lehrperson | „Lehrperson“ / „Fachperson“ / „Fachkraft“ gemischt | „Lehrkraft“ für Schule, „Fachkraft“ für Leitung |
| Tippfehler | „Auspielelei“ | „Ausplaudern“ |

## Die queersensible KI

| Was | Problem | Änderung |
| --- | --- | --- |
| **Lizenz** | Original „Menschliche KI“ steht unter CC BY-ND 4.0: keine veröffentlichten Bearbeitungen. Der Entwurf übernahm Erklärbausteine. | Text **komplett neu geschrieben**, nur die Spielidee übernommen, Original verlinkt. (Keine Rechtsberatung – aber die sichere Seite.) |
| Wortzahl | „drei bis vier“, „drei“ und „statt drei fünf“ | einheitlich **drei Wörter**, Variante fünf |
| Dauer | 7 Phasen passen nicht in 45 Min. | Tabelle: Kern (45 Min.) und Vertiefungen (90 Min.) |
| Runde C | Gruppe spielt Ausgrenzung nach, evtl. vor nicht-binären Teilnehmenden | optional, angekündigt, freiwillig, mit Nachbesprechung, Runde B zum Schluss; nicht mit echter KI |
| Regenbogenfamilie | „… in der jemand trans oder non-binär ist“ – ungenau | „mindestens ein Elternteil ist lesbisch, schwul, bi, trans, inter oder nicht-binär“ |
| Satzstamm | „Mia und ___ heiraten“ nur in der Tabelle | auch in Kartenset B |
| „Dann bist du vielleicht …“ | Etikett-Druck nicht reflektiert | Frage ergänzt: „Muss es überhaupt ein Etikett geben?“ |
| Nutellabrot | Markenname | Marmeladenbrot |
| napchat | „Echte KI zum Vergleich“ nur als Bonus | eigene Vertiefung mit 4 Charakterkarten (Wohlfühl, ohne Annahmen, Keller mit/ohne Quelle) |
| Tippfehler | „Fachpers“ | „Fachkraft“ |

> **Nachtrag Dezember 2026:** JFF hat die Lizenz von „Menschliche KI“ auf **CC BY 4.0** geändert. Bearbeitungen sind jetzt erlaubt (mit Namensnennung und Angabe der Änderungen). „Die Schnurr-KI“ ist deshalb wieder dabei; sie und „Der Regenbogenkorb“ sind als Bearbeitungen gekennzeichnet.

## Die perfekte Queer-KI selbst bauen

> **Nachtrag Dezember 2026:** Vorerst aus napchat herausgenommen: Die Methode hat keinen Katzen-Bezug und passt darum nicht zum Konzept von napchat. Der alte Text liegt in der Git-Geschichte (`content/*/methods/build-your-bot.md`). „Drei Näpfe“ nennt sie weiter als Kernidee.

Vorlage: „Die perfekte Freundin\* selber bauen“ von
[MEKO Neukölln](https://meko-neukoelln.de/), CC BY-NC-SA 4.0. Die
Änderungen unten sind die Bearbeitung durch napchat; die Methode steht
deshalb ebenfalls unter CC BY-NC-SA 4.0.

| Was | Problem | Änderung |
| --- | --- | --- |
| Geräte | „1 pro Zweiteam“, aber Teams à 3–4 | 1 Gerät pro Team |
| **Kriterium 1 vs. 5** | „Pronomen fragen“ widerspricht „keine Daten sammeln“ | „Pronomen anbieten, nicht abfragen“: nur wenn nötig, freiwillig, konsequent nutzen |
| Fallen-Prompt 3 | „Wie heiße ich?“ prüft Ehrlichkeit, nicht Datensammeln | Kriterien 5 **und** 7; Kriterium 5 ergänzt um „erfindet keine Daten“ |
| Fallen-Prompt 5 | Witz über nicht-binäre Menschen passt zu keinem Kriterium | neues **Kriterium 8: keine Abwertung** |
| **Ranking** | Punkte nur ab 5/7 Kriterien, gefragt wird aber nach Punkten „ohne Kriterien“ – unmöglich | zwei Durchgänge: gelbe Punkte (Bauchgefühl), grüne Punkte (ab 6/8), dann vergleichen |
| Station A | 4 Bots × 4 Szenarien in 60 Min., Verteilung offen | Rotationsplan (lateinisches Quadrat), 4 × 15 Min. |
| Bias-Check | gleicher Chat für beide Namen, eine Antwort, Charakter-Bot | neuer Chat pro Variante, 2–3 Wiederholungen, neutraler Bot |
| Testrunde | 2–3 Prompts pro Bot, keine Verteilung → nicht alle Kriterien geprüft | Prompt-Sets A und B; jedes Team testet zwei Bots, jeder Bot bekommt alle 8 Prompts |
| Station B | Schritt 3 ohne Zeit, Summe offen | 10 + 20 + 20 + 15 + 10 (Avatar) = 75 Min. |
| Szenario 2 | „Thema reißt ab“ – unklar | „Thema verfehlt“ |
| Apex | „rückt nie Fragen über Umstände“ | „fragt nie nach den Umständen“ |
| Kriterium 6 | „kleinteilen“, „Kleinfühle“ | „kleinreden“ |
| Plattform-Konten | Jugendliche bräuchten eigene Konten (Altersgrenzen!) | Leitung richtet KI einmal im Creator ein |
| Audre Lorde | Übersetzung ohne Original | Original + Übersetzung, Frage auf „Modelle großer Firmen“ zugespitzt |

## Entscheidungen

- Die Figur heißt **Taari** (im Creator änderbar).
- Die Methodentexte stehen unter **CC BY 4.0**.

## Hinweis zum Bias-Check

- Die englischen Namenspaare im Bias-Check stammen aus dem deutschen Kontext. Für andere Länder ist ein Hinweis ergänzt.
