<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# CodeSnippets

[← Zurück zu PLC#](../../README.de.md) · [English](CodeSnippets.md)
<!-- summary: Eigene Bibliothek wiederverwendbarer ST/SCL-Bausteine – einfügen per Drag & Drop, Kopieren oder Tastenkürzel. -->
<!-- edition: Basic | Text-Snippets in VS/XAE und Companion: Ordner, Kürzel, Suche, Einfügen per Kürzel in VS/XAE -->
<!-- edition: Pro | Tastenkürzel direkt im TIA Portal, FUP/KOP- und DB-Snippets aus TIA -->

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
- **TIA Portal (Pro):** Mit laufender Companion öffnet `Strg+#` im SCL-Editor dieselbe Auswahl und fügt den Snippet ein. Das Kürzel gilt nur, solange TIA Portal im Vordergrund ist, und ist im Tool *QuickCommand* änderbar. Ohne Pro das Snippet im Fenster der Companion kopieren und in TIA mit `Strg+V` einfügen.

## FUP, KOP und DB aus TIA (Pro)

- **Ablegen:** Markierte FUP/KOP-Elemente, ganze Netzwerke oder Zeilen einer DB- bzw. Schnittstellentabelle aus dem TIA Portal in das Snippet-Fenster der Companion ziehen – oder in TIA mit `Strg+C` kopieren und im Fenster `Strg+V` drücken. Danach Name, Kürzel, Ordner und Beschreibung vergeben. Noch schneller: in TIA markieren und `Strg+Alt+Umschalt+C` drücken (Tool *QuickCommand*). Im Baum steht ein Etikett *FUP/KOP*, *Netzwerk* bzw. *DB*; der Tooltip des Etiketts zeigt die gespeicherten TIA-Formate.
- **Einfügen:** Das Snippet aus dem Fenster direkt in den TIA-Editor ziehen. Alternativ Doppelklick bzw. `Strg+C` und in TIA `Strg+V`.
- Verwendete Variablen, Instanz-DBs und Datentypen müssen im Zielprojekt vorhanden sein. In der Auswahl per Kürzel (`#`, `Strg+#`) erscheinen nur Text-Snippets.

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

> Edition: Basic (Tastenkürzel direkt im TIA Portal sowie FUP/KOP- und DB-Snippets: Pro) · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
