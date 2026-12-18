<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# CodeSnippets

[← Zurück zu PLC#](../../README.de.md) · [English](CodeSnippets.md)
<!-- summary: Eigene Bibliothek wiederverwendbarer ST/SCL-Bausteine – einfügen per Drag & Drop, Kopieren oder Tastenkürzel. -->
<!-- edition: Basic | Text-Snippets in VS/XAE und Companion: Ordner, Kürzel, Suche, Einfügen per Kürzel in VS/XAE -->
<!-- edition: Pro | Tastenkürzel direkt im TIA Portal, FUP/KOP- und DB-Snippets aus TIA -->

Eigene Bibliothek wiederverwendbarer ST/SCL-Codeblöcke in farbigen Ordnern – einfügen per Kürzel, Drag & Drop oder Doppelklick.

## So geht's

1. **Öffnen:** *PLC# → CodeSnippets* (Visual Studio, XAE Shell) oder in der Companion.
2. **Anlegen:**
   - Code im Editor markieren und ins Fenster ziehen, oder
   - Code kopieren und im Fenster `Strg+V` drücken, oder
   - Symbolleiste *Neues Snippet*.
3. **Ordnen:** *Neuer Ordner* und *Neuer Unterordner* (beliebig tief) mit Farbe. Sortieren per Ziehen, *In Ordner verschieben* oder `Alt+↑/↓`.
4. **Kürzel:** einem Snippet ein eindeutiges **Kürzel** geben, z. B. `step` – in der Liste als `#step`.
5. **Kopieren:** Doppelklick oder `Strg+C` kopiert das Snippet, `Enter` fügt es direkt ein.
6. **Suchen:** filtert nach Name, Kürzel und Code in allen Ordnern; mehrere Wörter müssen alle vorkommen.

## Einfügen per Kürzel

- **TIA Portal (Pro):** Mit laufender Companion öffnet `Strg+#` im SCL-Editor eine Auswahl am Cursor und fügt das Snippet ein (änderbar in *QuickCommand*). Ohne Pro das Snippet in der Companion kopieren und mit `Strg+V` einfügen.
- **Jeder Editor in VS/XAE:** `Strg+Alt+Umschalt+#` (*Snippet per Key einfügen*) öffnet die Auswahl. Tippen filtert, `Enter` fügt ein, `Esc` schließt. Der Inhalt der Zwischenablage bleibt erhalten.
- **Visual-Studio-Texteditor:** `#` tippen öffnet die Liste; `#st` filtert, `Enter`/`Tab` fügt mit passender Einrückung ein. In `.scl`- und anderen Code-Dateien `##st` verwenden.
- **TwinCAT-ST-Editor:** Mit der Option unter *Extras → Optionen → PLC# → Editor* öffnet auch ein getipptes `#` die Auswahl. Literale wie `T#5S` oder `16#FF` lösen nichts aus.

## FUP, KOP und DB aus TIA (Pro)

- **Ablegen:** FUP/KOP-Elemente, Netzwerke oder DB-/Schnittstellenzeilen aus dem TIA Portal ins Snippet-Fenster ziehen oder mit `Strg+C` kopieren und dort `Strg+V` drücken. Schneller: `Strg+Alt+Umschalt+C` in TIA (*QuickCommand*). Die Liste kennzeichnet sie als *FUP/KOP*, *Netzwerk* oder *DB*.
- **Einfügen:** Snippet in den TIA-Editor ziehen oder kopieren und in TIA `Strg+V` drücken.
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
