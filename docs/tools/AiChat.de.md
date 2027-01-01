<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# AI-Chat

[← Zurück zu PLC#](../../README.de.md) · [English](AiChat.md)
<!-- summary: Chat mit dem eigenen KI-Konto, das PLC# steuert: Variablen suchen, Werte lesen, Signale aufzeichnen, Dashboards anlegen, Diagnosedaten auswerten; mit lokalem Modell komplett offline, Claude Code einfach über den MCP-Server. -->
<!-- edition: Free | Chat mit dem eigenen KI-Konto oder komplett offline mit einem lokalen Modell, Antworten aus den PLC#-Anleitungen, Claude Code über MCP -->
<!-- edition: Basic | Nutzt die PLC#-Tools deiner Edition: Variablen suchen, Werte lesen, nach deiner Bestätigung schreiben -->
<!-- edition: Pro | Dazu die Pro-Tools und ihre Ergebnisse, z. B. Schrittketten mit gemessenen Schrittzeiten -->
<!-- edition: Ultimate | Dazu Signale aufzeichnen und auswerten (QuickScope) und alle Diagnosedaten -->

Ein Chat mit deinem **eigenen** KI-Konto – Claude, ChatGPT, Gemini oder ein lokales Modell –, der die PLC#-Tools nutzt: Variablen suchen, Werte lesen, Signale aufzeichnen, Dashboards anlegen. Auch parallel mit Claude Code über den PLC#-MCP-Server nutzbar. Fragen zu PLC# selbst beantwortet er aus den mitgelieferten Anleitungen („Wie zeichne ich mit QuickScope auf?“).

> Edition: alle (auch die Testversion; jedes Werkzeug nur, wenn deine Edition das Tool dahinter enthält, im Chat wie über MCP) · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal

## Voraussetzungen

- Ein **API-Schlüssel** des Anbieters (ein Chat-Abo wie Claude Pro oder ChatGPT Plus reicht nicht; abgerechnet wird über dein Konto) – oder ein lokaler Server mit OpenAI-kompatibler API (Ollama, LM Studio).
- Für SPS-Werte: das TwinCAT-Projekt der aktiven Datei (Visual Studio/XAE) oder eine gespeicherte ADS- oder OPC-UA-Verbindung (Companion).

## Kostenlose Möglichkeiten

- **Gemini Flash:** Google AI Studio vergibt einen kostenlosen Schlüssel mit Tageslimit. Im kostenlosen Kontingent darf Google die Eingaben nutzen – keine vertraulichen Projektdaten senden.
- **Lokales Modell:** Ollama oder LM Studio führen das Modell auf deinem Rechner aus, ohne Konto und Internet. Die Qualität hängt von Modell und Hardware ab.
- Claude und ChatGPT haben kein kostenloses API-Kontingent. Ein leerer Chat bietet beide kostenlosen Wege mit einem Klick an.

## So geht's

1. **Öffnen:** *Erweiterungen → PLC# → Allgemein → AI-Chat* (Visual Studio/XAE) oder *Allgemein → AI-Chat* (Companion).
2. **Schlüssel eintragen:** Das Zahnrad öffnet die Einstellungen. Schlüssel werden verschlüsselt für deinen Windows-Benutzer gespeichert. Für einen lokalen Server dessen Adresse eintragen, z. B. `http://localhost:11434/v1`.
3. **Modell wählen:** Anbieter und Modell unten an der Eingabe; der Kreispfeil lädt die verfügbaren Modelle.
4. **Chatten:** `Enter` sendet, `Umschalt+Enter` fügt eine Zeile ein, *Stopp* bricht ab. Jeder Werkzeugaufruf erscheint als kleine Zeile mit dem Ergebnis im Tooltip.
5. **Dateien anhängen:** Büroklammer oder Drag & Drop – Textdateien bis 4 MB (Code, TcPOU/XML, CSV, JSON, Logs). CSV-Dateien mit Zahlen wertet die KI wie Aufzeichnungen aus.
6. **In die SPS schreiben:** Will die KI schreiben, zeigt ein gelber Hinweis Variable und Wert. Nur der Blitz schreibt; *Ablehnen* verwirft.

## Arbeiten mit dem Chat

- **Chats und Ordner:** wie bei CodeSnippets – `+` neuer Chat, Ordner mit Farbe, Ziehen verschiebt, `F2` benennt um, das Feld über der Liste filtert. Der neueste Chat steht oben.
- **Rückfragen:** Die KI kann mit Antworten zum Anklicken nachfragen; *Überspringen* macht ohne Antwort weiter.
- **Code:** Codeblöcke mit Kopierknopf; ST und SCL farbig wie im Editor.
- **Schnell-Prompt:** `Strg+Umschalt+Alt+A` öffnet eine Sprechblase am Cursor; *Hauptchat* übernimmt das Gespräch ins Fenster.
- **Spracheingabe:** Das Mikrofon diktiert mit der Windows-Spracherkennung (offline). Fehlt sie, das Sprachpaket in den Windows-Einstellungen hinzufügen oder `Win+H` nutzen.
- **Schmales Fenster:** Unter etwa 560 px öffnet sich die Liste bei Bedarf über dem Chat.

## Komplett offline

Mit einem lokalen Modell verlässt nichts den Rechner; die Eingabe zeigt die grüne Pille *Offline*.

1. **Ollama** oder **LM Studio** installieren und ein Modell mit Werkzeug-Unterstützung laden, z. B. `ollama pull qwen2.5` (oder `qwen3`, `llama3.1`, `gpt-oss`). In LM Studio den lokalen Server starten.
2. Im leeren Chat *Lokales Modell (offline)* oder in den Einstellungen *Suchen* klicken. PLC# findet den Server (Ollama Port 11434, LM Studio Port 1234) und wählt ein Modell mit Werkzeugen.

Kleine Modelle (7–8 B) laufen ohne Grafikkarte, sind aber langsamer und ungenauer. Für lange Werkzeuglisten in Ollama mehr Kontext einstellen (`OLLAMA_CONTEXT_LENGTH=16384`).

## Claude Code (MCP)

1. In den Einstellungen *MCP-Server an* einschalten.
2. *Befehl kopieren* und im Terminal ausführen (`claude mcp add … plcsharp …`).
3. Claude Code nutzt dieselben Werkzeuge, solange das AI-Chat-Fenster offen ist.

In der Companion zeigt die Statusleiste bei aktiviertem Server, ob er läuft (grün mit Port), noch nicht gestartet ist (gelb) oder nicht starten konnte (rot). Ein Klick öffnet den AI-Chat.

Der Server hört nur auf `127.0.0.1` und verlangt ein Token; *Neues Token* sperrt das alte.

## Werkzeuge der KI

| Werkzeug | Zweck |
|---|---|
| `plc_list_connections` | Verbindungen auflisten |
| `plc_find_symbols` | Variablen suchen |
| `plc_read` | Aktualwerte lesen |
| `plc_write` | Einen Wert schreiben; braucht deine Bestätigung |
| `plc_record` | Bis 60 s aufzeichnen und auswerten (Min, Max, Mittel, Flanken); braucht Ultimate (QuickScope) |
| `dashboard_list` / `dashboard_create` | QuickDashboards auflisten oder anlegen |
| `report_list` / `_read` / `_create` / `_update` / `_check` | Abnahmeprotokolle mit Ordnern, Prüfpunkten und Kriterien vorbereiten und ihre Variablen prüfen; abnehmen kann nur ein Mensch; braucht Ultimate |
| `plcsharp_help_list` / `_read` / `_search` | PLC#-Anleitungen lesen und durchsuchen |
| `plcsharp_status` | Edition, verfügbare und offene Tools, vorhandene Daten |
| `plcsharp_data_list` / `_read` / `_analyze` | Vorhandene Ergebnisse nutzen und Aufzeichnungen auswerten |
| `plcsharp_actions` / `plcsharp_run` | Funktionen offener Tools starten |
| `ask_user` | Dir eine Frage stellen (nur im Chat) |

## Vorhandene Daten und Tools

Die KI prüft zuerst, was PLC# schon weiß, statt es neu zu ermitteln – das spart Zeit und Kosten.

- **Gespeicherte Ergebnisse** (die letzten 40, bleiben nach Neustart): EtherCAT-Topologie mit Diagnose, letzter PROFINET-Scan, Schrittketten mit Schrittzeiten, Aufzeichnungen aus QuickScope und der KI, angehängte Dateien.
- **Offene Tools:** Die KI kann dort Funktionen starten, z. B. die EtherCAT-Topologie lesen, einen PROFINET-Scan starten oder Schrittketten einige Sekunden beobachten – online nur so lange wie nötig.
- **Edition:** nur was deine Edition enthält; in der Testversion gelten die Tageslimits.

## Hinweise

- Was du teilst (z. B. Variablennamen und Werte), geht an den gewählten Anbieter; mit einem lokalen Modell bleibt alles auf deinem Rechner.
- Chats und abgelegte Ergebnisse liegen verschlüsselt unter `%AppData%\PlcSharp\AiChat`. Nur dein Windows-Benutzer kann sie öffnen, auf einem anderen PC sind sie nicht lesbar.
