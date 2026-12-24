<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickSearch

[← Zurück zu PLC#](../../README.de.md) · [English](QuickSearch.md)
<!-- summary: Jeden Text in einem TwinCAT- oder TIA-Projekt schon beim Tippen finden und direkt zur Zeile springen. -->
<!-- remote: Im ganzen Projekt suchen; ein Treffer öffnet den Baustein an der Zeile. -->

Volltextsuche über alle Bausteine eines TwinCAT-Projekts – POUs, DUTs, GVLs, Methoden, Aktionen und Properties. In der Companion auch über die SCL-Bausteine (FB, FC, OB) eines TIA-Projekts, die schon einmal geladen wurden. Ergebnisse erscheinen beim Tippen, ein Doppelklick springt an die Stelle im bevorzugten ST-Editor.

## So geht's

1. **Öffnen:** In Visual Studio bzw. der XAE Shell `Strg+Alt+Umschalt+Q` oder *PLC# → TwinCAT → QuickSearch*. Der Index wird für die geöffnete Projektmappe aufgebaut. In der Companion zuerst den Projektordner wählen.
2. **Suchen:** Suchbegriff eingeben. Die Liste zeigt Baustein, Teil (Deklaration, Methode …), Zeile und die Fundstelle hervorgehoben.
3. **Springen:** Doppelklick oder `Enter` öffnet den Baustein und markiert die Zeile. In der Companion wird die Datei im Standardeditor geöffnet.

## Optionen

| Knopf | Wirkung |
|---|---|
| `Aa` | Groß-/Kleinschreibung beachten |
| `ab` | Nur ganze Wörter |
| `.*` | Suchbegriff als regulärer Ausdruck |
| `//` | Treffer in Kommentaren und Strings ignorieren |

## Suchfeld, Verlauf und Filter

- **Mehrere Suchbegriffe:** `+` im Kopf der Suchtabelle hängt eine Zeile an, der Papierkorb entfernt sie. Jede Zeile hat eigene Optionen und zeigt ihre Trefferzahl; Bereich und *Suchen in* gelten für alle. Mit mehreren Begriffen erscheinen die Treffer je Begriff gruppiert – Klick auf den Gruppenkopf klappt auf oder zu, die Knöpfe rechts über der Liste klappen alle.
- **X** oder `Esc` leert das Suchfeld. Der Pfeil rechts im Feld (oder `Alt+↓`) öffnet die letzten Suchen; `Entf` entfernt einen Eintrag.
- **Symbolsuche** (Schalter mit dem Etikett): sucht nur in deklarierten Namen – Bausteine, Methoden, Typen, Variablen und Enum-Werte. Die Spalte „Teil“ zeigt Bereich und Datentyp, z. B. `VAR_INPUT · BOOL`; gleiche Namen stehen oben.
- **Suchen in:** FB, FC, PRG, DUT, GVL lassen sich einzeln oder gemeinsam wählen. Ohne Auswahl wird überall gesucht; Methoden, Aktionen und Properties gehören zu ihrem Baustein.
- **Bereich** wie in Visual Studio: aktives Dokument, offene Dokumente, aktueller Ordner, aktuelles Projekt oder ganze Projektmappe. In der Companion sind die Dokumente die geöffneten Baustein-Editoren, das aktuelle Projekt ist das aktive Projekt im Projektmappen-Explorer und die Projektmappe umfasst alle TwinCAT-Projekte der Mappe.
- **Auto-Refresh** (Standard an): wechselt das aktive Dokument oder ändert sich eine Datei, wird die Suche wiederholt. Ausgeschaltet bleibt das Ergebnis stehen; der Knopf daneben sucht von Hand neu.
- In der Companion öffnet Doppelklick oder `Enter` den Treffer im Baustein-Editor und markiert die Zeile.

## Gut zu wissen

- Der Index aktualisiert sich selbst, wenn Dateien gespeichert oder per Git geändert werden.
- Gesucht wird in den gespeicherten Dateien. Ungespeicherte Änderungen im Editor erscheinen erst nach dem Speichern.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
