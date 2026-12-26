<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickCommand

[← Zurück zu PLC#](../../README.de.md) · [English](TextTransform.md)
<!-- summary: Tastenkürzel im SCL-Editor des TIA Portals, in VS und XAE: Schrittketten nummerieren, Snippets ablegen, MiniScope öffnen, Code formatieren. -->

Tastenkürzel direkt im TIA Portal, in TwinCAT XAE und Visual Studio. Jedes Kürzel lässt sich ändern oder abschalten. Für TIA läuft die Companion im Infobereich oder Visual Studio/XAE ist geöffnet; Openness ist nicht nötig.

## So geht's

1. *QuickCommand* **öffnen**, in der Companion oder unter *PLC# → TIA Portal* in Visual Studio/XAE. Laufen beide, bedient die Companion die Kürzel; die Liste gilt für beide. *Tastenkürzel aktiv* einschalten; jedes Kürzel lässt sich einzeln (Häkchen vor der Zeile) aus- und einschalten und ändern.
2. Im Editor Code markieren.
3. Tastenkürzel drücken – die Markierung wird ersetzt bzw. die Aktion ausgeführt.

## Alle Tastenkürzel

| Tastenkürzel | Aktion | Wo |
|---|---|---|
| `Strg+Alt+Umschalt+R` | CASE-Schritte neu nummerieren (*Case-Of Refresh*) | TIA (Pro), VS/XAE, Baustein-Editor |
| `Strg+Alt+Umschalt+F` | Markierten Code formatieren (*ST/SCL-Formatter*) | TIA, VS/XAE |
| `Strg+Alt+Umschalt+K` | Zeilen aus- bzw. einkommentieren (`//`) | TIA |
| `Strg+Alt+Umschalt+C` | Markierung als Snippet anlegen (auch FUP/KOP-Elemente und DB-Zeilen, siehe *CodeSnippets*) | TIA, VS/XAE |
| `Strg+Alt+Umschalt+#` | Snippet aus der Auswahl einfügen | TIA (Pro), VS/XAE, jedes Programm |
| `Strg+Alt+Umschalt+X` | Querverweise der Markierung (Pro, siehe unten) | TIA |
| `Strg+Umschalt+X` | Zeile ausschneiden | TIA (Pro) |
| `Strg+Umschalt+V` | Zwischenablage als Zeile oberhalb einfügen | TIA (Pro) |
| `Strg+Alt+Umschalt+M` | Neues *MiniScope*-Fenster öffnen | überall, VS/XAE |
| `Strg+Alt+Umschalt+D` | *QuickDashboard*-Auswahl am Mauszeiger, öffnet das gewählte als Widget | überall, VS/XAE |
| `Strg+Alt+Umschalt+A` | Schnell-Prompt des *AI-Chats* am Cursor | überall, VS/XAE |
| `Strg+Alt+Umschalt+Q` | *QuickSearch* öffnen | VS/XAE |

In VS/XAE lassen sich die Kürzel unter *Extras → Optionen → Umgebung → Tastatur* (Befehle `PLC#.…`) ändern, in der Companion in der Liste von *QuickCommand*.

**Querverweise (`Strg+Alt+Umschalt+X`, ab Pro):** Einen Baustein, eine PLC-Variable, ein DB-Element (z. B. `"DB_Main".Speed`) oder eine Adresse (`%I0.0`) markieren und das Kürzel drücken. Ein kleines Fenster am Cursor zeigt alle Verwendungsstellen mit Baustein, Stelle und Zugriff (Lesen, Schreiben, Aufruf); die Chips *Alle*, *Lesen*, *Schreiben* filtern. Enter oder Doppelklick öffnet den verwendenden Baustein in TIA (die Stelle selbst kann TIA nicht anspringen), Esc schließt. Die Markierung bleibt unverändert. Dafür muss die Companion mit dem TIA-Projekt verbunden sein (Rechtsklick auf das TIA-Projekt → *Verbinden*); lokale Variablen (`#name`) haben keine projektweiten Querverweise.

## Gut zu wissen

- Im TIA Portal wird die Markierung über die Zwischenablage gelesen und eingefügt; der vorherige Inhalt der Zwischenablage wird danach wiederhergestellt.
- Mit `Strg+Z` in TIA lässt sich die Änderung rückgängig machen.
- Beim Schließen des Companion-Fensters läuft die App im Infobereich weiter, damit die Tastenkürzel aktiv bleiben.

> Edition: Basic · Umgebung: Siemens TIA Portal, Beckhoff TwinCAT
