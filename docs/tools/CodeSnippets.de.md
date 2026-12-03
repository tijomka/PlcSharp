<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# CodeSnippets

[← Zurück zu PLC#](../../README.de.md) · [English](CodeSnippets.md)

Eigene Bibliothek wiederverwendbarer ST/SCL-Codeblöcke, sortiert in farbigen Ordnern. Ein Doppelklick kopiert ein Snippet in die Zwischenablage.

## So geht's

1. **Öffnen:** *PLC# → CodeSnippets* (Visual Studio, XAE Shell) oder in der Companion.
2. **Anlegen:**
   - Code im Editor markieren und ins Fenster ziehen, oder
   - Code kopieren und im Fenster `Strg+V` drücken, oder
   - Symbolleiste *Neues Snippet*.
3. **Ordnen:** *Neuer Ordner* legt einen Ordner mit Farbe an, *Neuer Unterordner* (Kontextmenü eines Ordners) einen Ordner darin – beliebig tief. Snippets und Ordner per Ziehen oder Kontextmenü *In Ordner verschieben* einsortieren, `Alt+↑/↓` ändert die Reihenfolge. Einen Ordner auf die Mitte einer anderen Ordner-Kopfzeile ziehen legt ihn hinein, oben/unten davor bzw. dahinter.
4. **Kürzel:** Im Snippet-Dialog lässt sich ein **Kürzel** (Key) vergeben, z. B. `step` (Buchstaben, Ziffern, `_`, `-`, eindeutig). Es erscheint als Plakette `#step` in der Liste.
5. **Kopieren:** Doppelklick oder `Strg+C` kopiert das Snippet in die Zwischenablage – der Eintrag blinkt kurz grün auf. Im Editor dann mit `Strg+V` einfügen. `Enter` oder das Kontextmenü fügen es direkt ein.
6. **Suchen:** Die Suchleiste filtert nach Name, Kürzel und Code in allen Ordnerebenen. Mehrere Wörter müssen alle vorkommen.

## Einfügen per Kürzel

- **Visual-Studio-Texteditor:** `#` tippen – die Liste aller Snippets erscheint, weitere Zeichen (z. B. `#st`) filtern, `Enter`/`Tab` ersetzt `#st` durch den Code (Folgezeilen mit der Einrückung der Zeile), `Esc` schließt. In TIA-SCL-Dateien (`.scl`) und anderen Code-Dateien heißt es `##st`, weil `#` dort schon belegt ist.
- **In jedem Editor in VS/XAE, auch im TwinCAT-ST-Editor:** `Strg+Alt+Umschalt+#` (*Snippet per Key einfügen*, auch im Kontextmenü des Editors) öffnet eine kleine Auswahl am Cursor. Tippen filtert nach Kürzel und Name, `↑/↓` wählt, `Enter` fügt ein, `Esc` schließt. Im TwinCAT-Editor wird über die Zwischenablage eingefügt; ihr Inhalt bleibt erhalten. `Strg+#` bleibt *Zeilenkommentar umschalten*.
- **TwinCAT-ST-Editor mit `#`:** Ist unter *Extras → Optionen → PLC# → Editor* die Option für TwinCAT/TIA-Editoren eingeschaltet, öffnet ein getipptes `#` (nach einer kurzen Pause) dieselbe Auswahl; der gewählte Snippet ersetzt das `#`, `Esc` lässt es stehen. Literale wie `T#5S` oder `16#FF` lösen nichts aus.
- **TIA Portal:** Mit laufender Companion öffnet `Strg+#` im SCL-Editor dieselbe Auswahl und fügt den Snippet ein. Das Kürzel gilt nur, solange TIA Portal im Vordergrund ist, und ist im Tool *TIA Text Transform* änderbar.

## Tastenkürzel im Fenster

| Taste | Aktion |
|---|---|
| `Enter` | Einfügen |
| `Strg+C` | Kopieren |
| `F2` | Bearbeiten |
| `Entf` | Löschen |
| `Alt+↑` / `Alt+↓` | Nach oben / unten |
| `Strg+V` | Neues Snippet aus der Zwischenablage |

## Gut zu wissen

- Gespeichert wird in `%AppData%\PlcSharp\Snippets.xml`. Über *Exportieren*/*Importieren* lassen sich Snippets weitergeben.
- Snippets aus VsPkmTools werden beim ersten Start zur Übernahme angeboten.

> Edition: Pro · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
