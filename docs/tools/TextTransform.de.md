<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickCommand

[← Zurück zu PLC#](../../README.de.md) · [English](TextTransform.md)
<!-- summary: Tastenkürzel im SCL-Editor des TIA Portals: Schrittketten nummerieren, Snippets ablegen – ohne Openness. -->

Tastenkürzel direkt im SCL-Editor von TIA Portal – ohne Openness. Die Companion läuft dafür im Infobereich mit.

## So geht's

1. **Companion starten** und *QuickCommand* öffnen. *Tastenkürzel aktiv* einschalten; jedes Kürzel lässt sich zusätzlich einzeln (Häkchen vor der Zeile) aus- und einschalten und ändern.
2. Im TIA-SCL-Editor Code markieren.
3. Tastenkürzel drücken – die Markierung wird ersetzt:

| Tastenkürzel | Aktion |
|---|---|
| `Strg+Alt+Umschalt+R` | CASE-Schritte neu nummerieren (wie *Case-Of Refresh*) |
| `Strg+Alt+Umschalt+K` | Zeilen aus- bzw. einkommentieren (`//`) |
| `Strg+Alt+Umschalt+C` | Markierung als Snippet anlegen (auch FUP/KOP-Elemente und DB-Zeilen, siehe *CodeSnippets*) |

**Querverweise (`Strg+Alt+Umschalt+X`, ab Pro):** Einen Baustein, eine PLC-Variable, ein DB-Element (z. B. `"DB_Main".Speed`) oder eine Adresse (`%I0.0`) markieren und das Kürzel drücken. Ein kleines Fenster am Cursor zeigt alle Verwendungsstellen mit Baustein, Stelle und Zugriff (Lesen, Schreiben, Aufruf); die Chips *Alle*, *Lesen*, *Schreiben* filtern. Enter oder Doppelklick öffnet den verwendenden Baustein in TIA (die Stelle selbst kann TIA nicht anspringen), Esc schließt. Die Markierung bleibt unverändert. Dafür muss die Companion mit dem TIA-Projekt verbunden sein (Rechtsklick auf das TIA-Projekt → *Verbinden*); lokale Variablen (`#name`) haben keine projektweiten Querverweise.

## Gut zu wissen

- Die Markierung wird über die Zwischenablage gelesen und eingefügt; der vorherige Inhalt der Zwischenablage wird danach wiederhergestellt.
- Mit `Strg+Z` in TIA lässt sich die Änderung rückgängig machen.
- Beim Schließen des Companion-Fensters läuft die App im Infobereich weiter, damit die Tastenkürzel aktiv bleiben.

> Edition: Basic · Umgebung: Siemens TIA Portal
