<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# WatchTable

[← Zurück zu PLC#](../../README.de.md) · [English](WatchTable.md)
<!-- summary: Beobachtungstabelle mit Aktualwert, Min/Max, Ordnern, Kommentaren und vorbereiteten Werten – für TwinCAT und TIA. -->
<!-- remote: Tabellen live verfolgen, Werte vorbereiten und nach der Rückfrage „alt → neu“ schreiben, Zeilen ergänzen und neue Tabellen anlegen. -->

Eine Beobachtungstabelle für SPS-Variablen: Aktualwert mit Vorwert und Trend, Min/Max, Typ, Adresse und Kommentar. Vorbereitete Werte werden auf Knopfdruck geschrieben; Ordner und Kommentarzeilen gliedern lange Listen.

## Voraussetzungen

- TwinCAT über ADS (eine gespeicherte ADS-Verbindung, in Visual Studio/XAE auch das TwinCAT-Projekt der aktiven Datei) oder Siemens S7-1200/1500 über OPC UA (gespeicherte Verbindung). Die gespeicherten Verbindungen gelten für Companion und Visual Studio/XAE.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *Beobachten und Steuern* → *WatchTable*, in der Companion im Projektmappen-Explorer unter der SPS-Verbindung. Ein Klick auf *Beobachtungstabellen* zeigt alle Tabellen und Ordner dieser Verbindung, ein Doppelklick auf eine Tabelle öffnet sie in einem eigenen Fenster. *Beobachten und Steuern* → *WatchTable* öffnet die zuletzt benutzte Verbindung. Die Fenster lassen sich andocken oder abziehen.
2. **Variablen hinzufügen:** In der letzten Zeile *Variable hinzufügen …* den Namen tippen. Vorschläge der Steuerung erscheinen wie IntelliSense (↑/↓, `Enter` übernimmt). Variablen lassen sich auch aus Editoren, der Deklaration, dem TIA Portal oder dem MiniScope in die Tabelle ziehen.
3. **Zeilen einfügen:** Die zwei Knöpfe neben *Ordner* setzen die Eingabezeile über oder unter die gewählte Zeile; `Enter` fügt die Variable dort ein, die nächste folgt darunter, `Esc` beendet. Der Knopf *Kommentarzeile* fügt unter der gewählten Zeile einen Kommentar ein. Alles steht auch im Kontextmenü.
4. **Gliedern:** Eine Eingabe mit `//` am Anfang wird eine Kommentarzeile. *Ordner* legt einen Ordner an; markierte Zeilen wandern hinein. Ordner klappen per Pfeil auf und zu, die Pfeilknöpfe der Symbolleiste klappen alle. `F2` benennt Ordner und Kommentare um.
5. **Ordnen:** Zeilen mit der Maus an eine andere Stelle oder in einen Ordner ziehen. Eine Linie zeigt, wo sie landen. Ein Klick auf einen Spaltenkopf sortiert, der Trichter filtert nur diese Spalte. Das Suchfeld filtert nach Name, Kommentar, Typ und Adresse.
6. **Online:** Der Online-Schalter liest alle Werte zyklisch (200 ms). BOOL-Werte zeigen einen Kreis (grau = FALSE, grün = TRUE). Unbekannte Variablen stehen rot, der Fehler steht im Tooltip. Ein geänderter Wert leuchtet kurz auf; die Spalte *Vorwert* zeigt den Wert vor der letzten Änderung, ein kleiner Pfeil, ob er gestiegen oder gefallen ist (BOOL: steigende bzw. fallende Flanke). Rechts neben dem Aktualwert zeigt *MicroScope* den Verlauf der letzten Sekunden als kleine Kurve. Der Knopf mit dem Kurvensymbol blendet die Spalte ein und aus, die Zahl daneben stellt die Länge ein (5 bis 60 s, für alle Tools).
7. **Min/Max:** Min und Max werden seit dem Einschalten mitgeschrieben, nur für Zahlen. Beim Überfahren der Zelle erscheint ein Knopf, der den Wert zurücksetzt. *Min/Max zurücksetzen* gilt für alle Zeilen.
8. **Werte schreiben:** Ein Klick in die leere Spalte *Vorbereitet* übernimmt den Aktualwert, ein Doppelklick invertiert BOOL, `Esc` leert die Zelle. Der Blitz in der Symbolleiste blinkt, solange etwas vorbereitet ist. Er schreibt alle vorbereiteten Werte einmalig nach einer Bestätigung („alt → neu“). Fehler stehen an der Zelle.
9. **Mehrere Tabellen und Ordner:** Es gibt beliebig viele Tabellen je SPS-Verbindung, geordnet in Ordnern und Unterordnern. In der Liste links und im Projektmappen-Explorer legst du sie per Rechtsklick an, importierst, benennst um (`F2`), duplizierst, exportierst oder löschst sie. Mit `Strg` und `Umschalt` wählst du mehrere, Ziehen verschiebt sie. In Visual Studio/XAE zeigt die Liste alle Verbindungen (Umschalter am Anfang der Symbolleiste).
10. **Verbindung wechseln:** Das Fenster zeigt die SPS-Verbindung nur an. Um sie zu wechseln, die Tabelle auf eine andere Verbindung ziehen oder per Rechtsklick *Verschieben nach* wählen.
11. **Weitergeben:** *Exportieren* speichert eine Tabelle als `.plcwatch`-Datei, z. B. für Kollegen oder zum Projekt. *Importieren* oder das Ziehen einer solchen Datei auf das Fenster nimmt sie als weitere Tabelle auf.
12. **Speichern:** Alle Tabellen werden automatisch gespeichert, mit Ordnern, Kommentaren und vorbereiteten Werten.

## Hinweise

- Typ, Kommentar und Adresse kommen bei TwinCAT aus der Symboltabelle. Über OPC UA ist der Typ erst nach dem ersten Wert bekannt; Kommentar und Adresse gibt es dort nicht.
- Die Vorschläge enthalten Zahlen und BOOL. STRING oder Strukturelemente lassen sich mit vollständigem Pfad eintippen.
- Wird eine SPS-Verbindung gelöscht, bleiben ihre Tabellen unter *Verbindung nicht gefunden* stehen, bis du sie zu einer anderen verschiebst.
- Geschrieben wird nur mit dem Blitz und nach Bestätigung, nie automatisch.

---

> Edition: Basic · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
