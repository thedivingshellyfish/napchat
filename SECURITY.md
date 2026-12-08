# Security

> 🌐 English · [Deutsch](#deutsch)

napchat runs in the browser and is used with young people. Please help
keep it safe.

## Reporting a problem

**Please do not open a public issue for a security problem.** Report
it privately on GitHub: tab **Security** → **Report a vulnerability**
(<https://github.com/thedivingshellyfish/napchat/security/advisories/new>).

Helpful to know:

- what is affected (page, setup link, file import, `tools/proxy.py`,
  `tools/serve.py` …) and which version (footer of the page),
- the steps to see it, ideally with a setup file or link,
- what could happen (e.g. "the API key goes to another server").

We answer as soon as we can – napchat is a small volunteer project,
so please allow a few days. Once a fix is out, we credit you in the
CHANGELOG if you like.

## What counts

- Code from a setup, link, file or AI answer that runs in the page.
- The API key reaching anybody but the AI it was typed in for.
- Chats or setups leaving the device without the facilitator's choice.
- `tools/proxy.py` passing on more than chats, or showing the key or
  the room code.
- `tools/serve.py` serving files outside the napchat folder.

Not a security problem: what an AI model answers. That is what the
workshops are about – please open a normal issue for a bad prompt or
method text.

## Supported versions

Only the latest release and `main` get fixes.

---

## Deutsch

**Bitte kein öffentliches Issue für ein Sicherheitsproblem.** Melde es
vertraulich auf GitHub: Reiter **Security** → **Report a
vulnerability**. Hilfreich: was betroffen ist und welche Version
(Fußzeile), die Schritte dorthin (am besten mit Setup-Datei oder
Link) und was passieren könnte. Wir antworten, so schnell es geht –
napchat ist ein kleines ehrenamtliches Projekt. Nach dem Fix nennen
wir dich gern im CHANGELOG. Was ein KI-Modell antwortet, ist kein
Sicherheitsproblem, sondern Thema der Workshops: dafür bitte ein
normales Issue. Fixes gibt es nur für das neueste Release und `main`.
