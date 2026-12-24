<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickSnapshot

[← Zurück zu PLC#](../../README.de.md) · [English](QuickSnapshot.md)
<!-- summary: Persistente Werte oder gewählte Datenbausteine einer SPS als CSV sichern – und wiederherstellen, mit Vergleich gegen die Aktualwerte. -->

Sichert die persistenten Werte einer Steuerung (Siemens, Beckhoff) als CSV-Datei und vergleicht eine solche Datei mit der Steuerung, bevor etwas zurückgeschrieben wird. Strukturen, FB-Instanzen und Arrays werden in einzelne Elemente aufgelöst (z. B. `GVL.stRecipe.rSpeed`, `GVL.aOffsets[3]`).

## So geht's

1. **Öffnen:** *Erweiterungen → PLC# → Inbetriebnahme → QuickSnapshot* (Visual Studio/XAE) oder *Inbetriebnahme → QuickSnapshot* (Companion). Das Ziel kommt aus dem TwinCAT-Projekt der aktiven Datei; in der Companion aus der ersten ADS-Verbindung, sonst die lokale PLC auf Port 851.
2. **Laden:** *Laden* liest Symbole und Aktualwerte (nur lesend). Die Statuszeile zählt gefundene und übersprungene Variablen (Zeiger, Referenzen, Interfaces, Arrays über 10.000 Elemente).
3. **Filtern:** durchsucht Symbol, Typ, Wert und Kommentar.
4. **Exportieren:** *CSV* speichert die Tabelle (Semikolon, UTF-8 mit BOM, öffnet in Excel) mit Kopfzeilen `# Target`, `# Date`, `# Project`. Werte als IEC-Literale (`T#1s500ms`, `TRUE`).
5. **Importieren:** *Import…* liest eine Snapshot-Datei und die aktuellen SPS-Werte und öffnet den Vergleich. Geschrieben wird noch nichts.

## Was gesichert wird

- **TwinCAT:** *Alle Werte*, *Persistent* (Standard), *Retain* oder *Persistent + Retain*. RETAIN-Variablen kommen aus den Quelldateien des SPS-Projekts, das dafür bekannt sein muss (VS/XAE: aktive Datei, Companion: gewähltes Projekt).
- **Siemens:** *Alle Werte* der gewählten Datenbausteine, *Remanent* (Standard), *Einstellwerte* oder *Remanent + Einstellwerte*.
- *Getrennte Dateien* schreibt je Art eine CSV (`<Name>_Retain.csv`, …).
- Der Import vergleicht die in der Datei gespeicherten Arten, unabhängig von der aktuellen Auswahl.

## Siemens S7-1200/1500 (Companion)

- **Projekt:** TIA-Projekt, Steuerung und OPC-UA-Verbindung zur CPU (*SPS-Verbindungen*) wählen. Ist das Projekt nicht verbunden, bietet PLC# die Verbindung über Openness an.
- **Datenbausteine:** Die Liste links zeigt alle DBs in ihren Ordnern; gelesen werden nur die angehakten.
- **Ohne TIA Portal:** Liegen alle gewählten DBs im Cache der letzten Verbindung, werden die Werte allein über OPC UA gelesen. Bei *Alle Werte* werden fehlende DBs über OPC UA durchsucht.
- **Aus dem TIA Portal:** Mit dem PLC#-Add-in öffnet *DB-Werte sichern* im Kontextmenü von DBs oder Ordnern den QuickSnapshot mit genau diesen DBs.
- **Voraussetzungen:** OPC-UA-Server der CPU aktiv; Elemente müssen „Erreichbar aus HMI/OPC UA“ sein (andere werden übersprungen und gezählt). Remanente Merker sind noch nicht enthalten.
- Siemens-Dateien lassen sich nur mit TIA-Projekten vergleichen, TwinCAT-Dateien nur mit TwinCAT-Projekten.

## Vergleich

- Spalten: Ist (Steuerung), Soll (Datei), Status und Ergebnis des letzten Schreibens.
- Status: *Gleich*, *Abweichend*, *Symbol fehlt*, *Typ geändert*, *Ungültiger Wert*. Verglichen wird der Wert (`16#FF` = `255`), REAL mit relativer Toleranz 1e-6.
- Abweichende Zeilen sind vorausgewählt. *Ausgewählte schreiben* fragt nach, schreibt die Dateiwerte einmal und liest danach erneut zum Vergleich.

## Zwei Snapshots vergleichen

*Vergleichen* in der Werkzeugzeile vergleicht zwei CSV-Dateien ohne Steuerung. Status: *Abweichend*, *Fehlend*, *Zusätzlich*, *Typ geändert*, *Gleich*; Chips filtern nach Status. `Strg+C` kopiert die gewählten Zeilen.

## Gut zu wissen

- Ohne Bestätigung wird nichts geschrieben. Nur schreiben, wenn die Maschine in einem sicheren Zustand ist.
- Datumstypen (DT, DATE, TOD) werden als Text verglichen und nicht geschrieben.
- Gezeigt wird nur der Kommentar des Symbols selbst, nicht der verschachtelter Elemente.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal (Companion)
