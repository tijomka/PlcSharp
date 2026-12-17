<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# AI-Chat

[← Zurück zu PLC#](../../README.de.md) · [English](AiChat.md)
<!-- summary: Chat mit dem eigenen KI-Konto, das PLC# steuert: Variablen suchen, Werte lesen, Signale aufzeichnen, Dashboards anlegen, Diagnosedaten auswerten; mit lokalem Modell komplett offline, Claude Code über MCP. -->
<!-- edition: Free | Chat mit dem eigenen KI-Konto oder komplett offline mit einem lokalen Modell, Antworten aus den PLC#-Anleitungen, Claude Code über MCP -->
<!-- edition: Basic | Nutzt die PLC#-Tools deiner Edition: Variablen suchen, Werte lesen, nach deiner Bestätigung schreiben -->
<!-- edition: Pro | Dazu die Pro-Tools und ihre Ergebnisse, z. B. Schrittketten mit gemessenen Schrittzeiten -->
<!-- edition: Ultimate | Dazu Signale aufzeichnen und auswerten (QuickScope) und alle Diagnosedaten -->

Ein einfacher Chat mit deinem **eigenen** KI-Konto (Claude, ChatGPT, Gemini oder ein lokales Modell). Die KI bekommt Werkzeuge von PLC#. Damit sucht sie Variablen, liest Werte, zeichnet Signale auf und legt QuickDashboards an. Gedacht ist der Chat für Projektvorbereitung und Inbetriebnahme, wenn Internet da ist. Ohne Internet geht es mit einem lokalen Modell.

Du kannst die KI auch einfach fragen, wie PLC# funktioniert („Wie zeichne ich mit QuickScope auf?“). Sie antwortet aus den mitgelieferten Anleitungen der Tools.

> Edition: alle (auch die Testversion; jedes Werkzeug nur, wenn deine Edition das Tool dahinter enthält, im Chat wie über MCP) · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal

## Voraussetzungen

- Ein **API-Schlüssel** des Anbieters. Ein Chat-Abo (Claude Pro, ChatGPT Plus) reicht nicht. Die Nutzung rechnet der Anbieter über dein Konto ab.
- Oder ein lokaler Server mit OpenAI-kompatibler API (Ollama, LM Studio).

## Kostenlos starten

- **Gemini Flash:** Google AI Studio gibt mit einem Google-Konto einen kostenlosen Schlüssel, ohne Zahlungsmittel. Die Flash-Modelle laufen in einem kostenlosen Kontingent mit Tageslimit. Im kostenlosen Kontingent darf Google die Eingaben zur Verbesserung nutzen: keine vertraulichen Projektdaten senden.
- **Lokales Modell:** Mit Ollama oder LM Studio läuft das Modell auf deinem Rechner, ohne Konto und ohne Internet. Die Qualität hängt vom Modell und vom Rechner ab.
- Claude (auch Haiku) und ChatGPT haben kein kostenloses API-Kontingent.
- Im leeren Chat bietet PLC# beide kostenlosen Wege mit einem Klick an.
- Für Steuerungswerte eine Verbindung wie bei QuickDashboard:
  - Visual Studio/XAE: das TwinCAT-Projekt der aktiven Datei.
  - Companion: eine gespeicherte ADS- oder OPC-UA-Verbindung.

## Komplett offline

Mit einem lokalen Modell arbeitet der AI-Chat ohne Internet: im Anlagennetz, auf dem IBN-Laptop, hinter der Firewall. Alle Werkzeuge, die abgelegten Daten und die Hilfe laufen lokal; nichts verlässt den Rechner. Oben in der Eingabe steht dann die grüne Pille *Offline*.

1. **Ollama** (ollama.com) oder **LM Studio** (lmstudio.ai) installieren, solange noch Internet da ist, und ein Modell laden, das Werkzeuge kann, zum Beispiel `ollama pull qwen2.5` (oder `qwen3`, `llama3.1`, `gpt-oss`). In LM Studio den lokalen Server einschalten.
2. Im leeren Chat *Lokales Modell (offline)* klicken oder in den Einstellungen *Suchen*. PLC# findet den Server (eingetragene URL, Ollama auf Port 11434, LM Studio auf Port 1234), übernimmt die Modelle und wählt eines mit Werkzeugen.
3. Kann ein Modell keine Werkzeuge, sagt der Chat das und nennt geeignete Modelle. Antwortet der Server nicht, kommt der Hinweis, ihn zu starten.

Tipp: Kleine Modelle (7–8 B) laufen auch ohne Grafikkarte, sind aber langsamer und ungenauer als Cloud-Modelle. Für lange Werkzeuglisten in Ollama einen größeren Kontext einstellen (`OLLAMA_CONTEXT_LENGTH=16384`). Lokale Agenten mit MCP-Unterstützung (z. B. LM Studio) können die PLC#-Werkzeuge auch über den MCP-Server nutzen.

## So geht's

1. **Öffnen:** In Visual Studio/XAE über *Erweiterungen* → *PLC#* → *AI-Chat*, in der Companion über *Inbetriebnahme* → *AI-Chat*.
2. **Schlüssel eintragen:** Das Zahnrad öffnet die Einstellungen. Dort trägst du je Anbieter den API-Schlüssel ein. Er wird verschlüsselt gespeichert und ist nur für deinen Windows-Benutzer lesbar. Für einen lokalen Server gibst du die URL an, zum Beispiel `http://localhost:11434/v1`.
3. **Modell wählen:** Anbieter und Modell wählst du unten in der Eingabe. Sie gelten für den angezeigten Chat und sind die Vorgabe für neue Chats. Der Pfeilkreis lädt die Modelle, die dein Schlüssel nutzen darf. Einen Modellnamen kannst du auch direkt eingeben.
4. **Chatten:** Die Nachricht unten eingeben. `Enter` sendet, `Umschalt+Enter` macht einen Zeilenumbruch. Werkzeugaufrufe der KI erscheinen als kleine Zeile; das Ergebnis steht im Tooltip. *Stopp* bricht eine laufende Antwort ab.
5. **Chats ordnen (wie bei CodeSnippets):**
   - `+` legt einen neuen Chat im gewählten Ordner bzw. im Ordner des offenen Chats an. Der Papierkorb löscht den angezeigten Chat.
   - Der Ordnerknopf legt einen Ordner mit Name und Farbe an. Unterordner, Bearbeiten und Löschen gibt es per Rechtsklick. Beim Löschen eines Ordners wandert sein Inhalt eine Ebene nach oben.
   - Chats und Ordner ziehst du auf einen Ordner, um sie zu verschieben. Ordner lassen sich auch sortieren. Ohne Ziehen geht es per Rechtsklick › *Verschieben nach*.
   - Je Ordner steht der neueste Chat oben.
   - Den Titel änderst du oben in der Werkzeugzeile, per Doppelklick oder mit `F2` in der Liste.
   - Das Feld über der Liste filtert nach Titel, Ordner und Text.
   - Der Listenknopf ganz links klappt die Liste ein und aus.
6. **Als schmales Seitenfenster:** Unter etwa 560 Pixel Breite stellt sich das Fenster um. Die Liste liegt dann bei Bedarf über dem Chat und schließt sich nach der Auswahl eines Chats. Anbieter und Modell stehen immer unten in der Eingabe und zeigen im schmalen Fenster kurze Namen.
7. **Dateien anhängen:** Mit der Büroklammer links in der Eingabe oder durch Ziehen auf den Chat hängst du Textdateien an (Code, TcPOU/XML, CSV, JSON, Log, bis 4 MB). CSV-Dateien mit Zahlen wertet die KI wie eine Aufnahme aus.
8. **Rückfragen:** Fehlt der KI eine Angabe, fragt sie über der Eingabe nach: mit Antworten zum Anklicken und/oder einem Eingabefeld. *Überspringen* lässt sie ohne Antwort weitermachen.
9. **Code übernehmen:** Codeblöcke stehen als Karte mit Sprache und Kopierknopf. ST und SCL sind farbig wie im Editor.
10. **Schnelleingabe:** `Strg+Umschalt+Alt+A` öffnet eine kleine Sprechblase am Cursor, ohne das große Fenster. Prompt eingeben (oder sprechen), `Enter` sendet, die Antwort erscheint in der Blase. Oben: *Hauptchat* öffnet den Chat im AI-Chat-Fenster, der Pin hält die Blase im Vordergrund, `X` oder `Esc` schließt. In der Companion lässt sich das Kürzel unter QuickCommand ändern oder abschalten.
11. **Spracheingabe:** Das Mikrofon neben der Büroklammer startet das Diktat mit der Windows-Spracherkennung (offline). Die erkannten Sätze landen im Eingabefeld; prüfen und senden. Erneut klicken beendet. Fehlt die Spracherkennung, das Sprachpaket mit Spracherkennung in den Windows-Einstellungen hinzufügen (oder `Win+H` nutzen).
12. **Schreiben in die Steuerung:** Will die KI einen Wert schreiben, erscheint über der Eingabe ein gelber Hinweis mit Variable und Wert. Erst der Blitz schreibt, *Ablehnen* verwirft.
13. **Claude Code verbinden (MCP):**
   1. In den Einstellungen *MCP-Server an* einschalten.
   2. *Befehl kopieren* klicken und den kopierten Befehl im Terminal ausführen (`claude mcp add … plcsharp …`).
   3. Danach nutzt Claude Code dieselben Werkzeuge, solange das AI-Chat-Fenster offen ist.

   Der Server lauscht nur auf `127.0.0.1` und verlangt ein Token. *Neues Token* macht den alten Zugang ungültig.

## Werkzeuge der KI

| Werkzeug | Zweck |
|---|---|
| `plc_list_connections` | Verbindungen anzeigen |
| `plc_find_symbols` | Variablen suchen |
| `plc_read` | Aktualwerte lesen |
| `plc_write` | Einen Wert schreiben, nur nach deiner Bestätigung |
| `plc_record` | Bis 60 s aufzeichnen und auswerten (Min, Max, Mittelwert, Flanken). Braucht Ultimate (QuickScope) |
| `dashboard_list` / `dashboard_create` | QuickDashboards anzeigen bzw. anlegen. Neue Dashboards erscheinen sofort in QuickDashboard |
| `plcsharp_help_list` / `_read` / `_search` | Die Anleitungen der PLC#-Tools auflisten, lesen und durchsuchen (für Fragen zu PLC#) |
| `plcsharp_status` | Edition, freigegebene Werkzeuge, offene Tools und vorhandene Daten |
| `plcsharp_data_list` / `_read` / `_analyze` | Vorhandene Ergebnisse der Tools lesen und Aufnahmen auswerten |
| `plcsharp_actions` / `plcsharp_run` | Funktionen geöffneter Tools anstoßen |
| `ask_user` | Rückfrage an dich, nur im Chat |

## Vorhandene Daten und Tools nutzen

Die KI arbeitet wie ein Assistent: Sie schaut zuerst, was PLC# schon weiß, und nutzt die Funktionen der Tools, statt alles selbst neu zu ermitteln. Das spart Zeit und Kosten.

- **Abgelegte Ergebnisse:** Die eingelesene EtherCAT-Topologie mit Online-Diagnose, der letzte PROFINET-Scan (TIA Hardware), die Schrittketten mit gemessenen Schrittzeiten, Aufnahmen aus QuickScope und von der KI sowie angehängte Dateien. Sie bleiben auch nach dem Neustart erhalten (die letzten 40).
- **Funktionen offener Tools:** Solange ein Tool offen ist, kann die KI dort etwas anstoßen, zum Beispiel die EtherCAT-Topologie lesen und kurz online diagnostizieren, einen PROFINET-Scan starten, Schrittketten einige Sekunden online beobachten oder die Aufnahmen des QuickScope-Projekts übernehmen. Danach ist alles wie vorher (Online nur so lange wie nötig).
- **Edition:** Die KI nutzt nur, was deine Edition enthält. In der Testversion gelten die Tageslimits der Tools.

## Hinweise

- Was du teilst (Variablennamen, Werte), geht an den gewählten Anbieter. Mit einem lokalen Modell bleibt alles auf dem Rechner.
- Chats liegen unter `%AppData%\PlcSharp\AiChat`.
