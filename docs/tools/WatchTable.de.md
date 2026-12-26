<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# WatchTable

[← Zurück zu PLC#](../../README.de.md) · [English](WatchTable.md)
<!-- summary: Beobachtungstabelle mit Aktualwert, Min/Max, Ordnern, Kommentaren und vorbereiteten Werten – für TwinCAT und TIA. -->
<!-- remote: Tabellen live verfolgen, Werte vorbereiten und nach der Rückfrage „alt → neu“ schreiben, Zeilen ergänzen und neue Tabellen anlegen. -->

Eine Beobachtungstabelle für SPS-Variablen: Aktualwert mit Vorwert und Trend, Min/Max, Typ, Adresse und Kommentar. Vorbereitete Werte werden auf Knopfdruck geschrieben; Ordner und Kommentarzeilen gliedern lange Listen.

## Voraussetzungen

- TwinCAT über ADS (eine gespeicherte ADS-Verbindung, in Visual Studio/XAE auch das TwinCAT-Projekt der aktiven Datei) oder Siemens S7-1200/1500 über OPC UA (gespeicherte Verbindung). Die gespeicherten Verbindungen gelten für Companion und Visual Studio/XAE.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *Beobachten und Steuern* → *WatchTable*, in der Companion im Projektmappen-Explorer unter *Beobachtungstabellen* (Doppelklick auf eine Tabelle) oder unter *Beobachten und Steuern* → *WatchTable* (zuletzt benutzte Tabelle). Jede Tabelle hat ihr eigenes Fenster, das sich andocken oder abziehen lässt.
2. **Variablen hinzufügen:** In der letzten Zeile *Variable hinzufügen …* den Namen tippen. Vorschläge der Steuerung erscheinen wie IntelliSense (↑/↓, `Enter` übernimmt). Variablen lassen sich auch aus Editoren, der Deklaration, dem TIA Portal oder dem MiniScope in die Tabelle ziehen.
3. **Gliedern:** Eine Eingabe mit `//` am Anfang wird eine Kommentarzeile. *Ordner* legt einen Ordner an; markierte Zeilen wandern hinein. Ordner klappen per Pfeil auf und zu, die Pfeilknöpfe der Werkzeugzeile klappen alle. `F2` benennt Ordner und Kommentare um.
4. **Ordnen:** Zeilen mit der Maus an eine andere Stelle oder in einen Ordner ziehen. Eine Linie zeigt, wo sie landen. Ein Klick auf einen Spaltenkopf sortiert, der Trichter filtert nur diese Spalte. Das Suchfeld filtert nach Name, Kommentar, Typ und Adresse.
5. **Online:** Der Online-Schalter liest alle Werte zyklisch (200 ms). BOOL-Werte zeigen einen Kreis (grau = FALSE, grün = TRUE). Unbekannte Variablen stehen rot, der Fehler steht im Tooltip. Ein geänderter Wert leuchtet kurz auf; die Spalte *Vorwert* zeigt den Wert vor der letzten Änderung, ein kleiner Pfeil, ob er gestiegen oder gefallen ist (BOOL: steigende bzw. fallende Flanke).
6. **Min/Max:** Min und Max werden seit dem Einschalten mitgeschrieben, nur für Zahlen. Beim Überfahren der Zelle erscheint ein Knopf, der den Wert zurücksetzt. *Min/Max zurücksetzen* gilt für alle Zeilen.
7. **Werte schreiben:** Ein Klick in die leere Spalte *Vorbereitet* übernimmt den Aktualwert, ein Doppelklick invertiert BOOL, `Esc` leert die Zelle. Der Blitz in der Werkzeugzeile blinkt, solange etwas vorbereitet ist. Er schreibt alle vorbereiteten Werte einmalig nach einer Bestätigung („alt → neu“). Fehler stehen an der Zelle.
8. **Mehrere Tabellen:** Es gibt beliebig viele Tabellen, jede merkt sich ihre SPS-Verbindung. Companion: im Projektmappen-Explorer per Rechtsklick auf *Beobachtungstabellen* anlegen oder importieren, per Rechtsklick auf eine Tabelle umbenennen, duplizieren, exportieren oder löschen; auch über das Menü *Projekt*, dort lässt sich der Zweig ausblenden. Visual Studio/XAE: Liste links (Umschalter am Anfang der Werkzeugzeile); `+` legt eine neue an, `F2` oder ein Doppelklick benennt um, der Rechtsklick dupliziert oder löscht.
9. **Weitergeben:** *Exportieren* speichert eine Tabelle als `.plcwatch`-Datei, z. B. für Kollegen oder zum Projekt. *Importieren* oder das Ziehen einer solchen Datei auf das Fenster nimmt sie als weitere Tabelle auf.
10. **Speichern:** Alle Tabellen werden automatisch gespeichert, mit Ordnern, Kommentaren und vorbereiteten Werten.

## Hinweise

- Typ, Kommentar und Adresse kommen bei TwinCAT aus der Symboltabelle. Über OPC UA ist der Typ erst nach dem ersten Wert bekannt; Kommentar und Adresse gibt es dort nicht.
- Die Vorschläge enthalten Zahlen und BOOL. STRING oder Strukturelemente lassen sich mit vollständigem Pfad eintippen.
- Geschrieben wird nur mit dem Blitz und nach Bestätigung, nie automatisch.

---

> Edition: Basic · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
