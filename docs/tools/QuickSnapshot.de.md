<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickSnapshot

[← Zurück zu PLC#](../../README.de.md) · [English](QuickSnapshot.md)
<!-- summary: Persistente Werte oder gewählte Datenbausteine einer SPS als CSV sichern und vor dem Zurückschreiben vergleichen. -->

Liest alle persistenten Variablen einer TwinCAT-Steuerung mit ihren Aktualwerten, speichert sie als CSV-Datei und vergleicht eine solche Datei mit der Steuerung, bevor Werte zurückgeschrieben werden. Strukturen, Funktionsbaustein-Instanzen und Arrays werden bis auf ihre Elemente aufgelöst (eine Zeile je Element, z. B. `GVL.stRecipe.rSpeed`, `GVL.aOffsets[3]`).

## So geht's

1. **Öffnen:** In Visual Studio/XAE über *Erweiterungen* → *PLC#* → *QuickSnapshot*, in der Companion über *Inbetriebnahme* → *QuickSnapshot*. Das Ziel (AMS Net ID und Port) kommt aus dem TwinCAT-Projekt der aktiven Datei; in der Companion ist es die erste ADS-Verbindung, sonst die lokale PLC auf Port 851.
2. **Laden:** *Laden* liest Symboltabelle und Aktualwerte (nur lesend). Die Statuszeile zeigt, wie viele Variablen gefunden und wie viele übersprungen wurden (Zeiger, Referenzen, Interfaces, Arrays über 10.000 Elemente, nicht lesbare Werte).
3. **Filtern:** Der Filter durchsucht Symbol, Typ, Wert und Kommentar.
4. **Exportieren:** *CSV* speichert die Tabelle (Semikolon, UTF-8 mit BOM, in Excel öffnenbar). Die Datei beginnt mit Kopfzeilen (`# Target`, `# Date`, `# Project`), danach `Symbol;Type;Value;Comment`. Werte stehen als IEC-Literale (`T#1s500ms`, `TRUE`, REAL mit Dezimalpunkt), STRING ohne Hochkommas.
5. **Importieren:** *Import…* öffnet eine Snapshot-Datei, liest die aktuellen Werte der Steuerung und öffnet das Vergleichsfenster. Es wird noch nichts geschrieben.

## Was gesichert wird

- Die Auswahlliste **Werte** in der Werkzeugzeile wählt, was gesichert wird:
  - TwinCAT: **Alle Werte** (jede elementare Variable der globalen Variablenlisten, ohne Systemlisten), **Persistent** (Vorgabe), **Retain** oder **Persistent + Retain**. RETAIN-Variablen liest PLC# aus den Quelldateien des PLC-Projekts (`VAR_GLOBAL RETAIN`, `VAR RETAIN`), die Instanzen aus der Steuerung. Dafür muss das Projekt bekannt sein (VS/XAE: aktive Datei, Companion: gewähltes Projekt).
  - Siemens: **Alle Werte** (jedes Element der gewählten Datenbausteine), **Remanent** (Vorgabe), **Einstellwerte** (Variablen mit dem Attribut „Einstellwert“) oder **Remanent + Einstellwerte**.
- Die Spalte *Art* zeigt, wozu eine Variable gehört. Eine Variable mit beiden Arten steht nur einmal in der Tabelle.
- **Getrennte Dateien:** Ist die Checkbox gesetzt (nicht bei *Alle Werte*), schreibt *CSV* je Art eine eigene Datei (`<Name>_Retain.csv`, `<Name>_SetPoint.csv` usw.). Vorhandene Dateien werden erst nach Rückfrage überschrieben.
- Beim Import vergleicht PLC# die Arten, die in der Datei stehen, unabhängig von der aktuellen Auswahl.

## Siemens S7-1200/1500 (Companion)

- **Projekt wählen:** Die Auswahlliste zeigt alle offenen Projekte der Mappe, TwinCAT und TIA gemischt. Bei einem TIA-Projekt wählt man zusätzlich die PLC und die OPC-UA-Verbindung zur CPU (unter *SPS-Verbindungen* angelegt).
- **Verbinden:** Ist das TIA-Projekt nicht verbunden, fragt PLC# nach. Mit *Ja* wird es das aktive Projekt, wird über Openness verbunden, und danach läuft der Snapshot.
- **Ohne Verbindung:** Stehen alle gewählten Datenbausteine im Cache der letzten Verbindung, läuft der Snapshot ohne TIA Portal (Werte über OPC UA). Bei **Alle Werte** werden Datenbausteine, die im Cache fehlen, über OPC UA durchsucht (jedes dort erreichbare Element; der Typ kommt aus dem Wert). Steht sonst nur ein Teil im Cache, fragt PLC# nach: *Ja* verbindet, *Nein* nimmt nur den Cache und überspringt die fehlenden Datenbausteine (im Protokoll aufgeführt).
- **Datenbausteine:** Links zeigt eine Liste alle Datenbausteine der PLC mit ihren Ordnern wie im TIA-Projektbaum, jeweils mit Checkbox. Die Checkbox eines Ordners wählt alle Datenbausteine darin. Über der Liste stehen Filter, *Alle* und *Keine*; der Knopf ganz links in der Werkzeugzeile blendet sie ein und aus. Gelesen werden nur die gewählten Datenbausteine. Die Liste kommt ohne Exporte aus dem Projektbaum; die Auswahl bleibt je Projekt und PLC erhalten, solange die Companion läuft (beim ersten Mal: alle).
- **Aus dem TIA Portal:** Mit dem PLC#-Add-in öffnet *DB-Werte sichern* im Kontextmenü von Datenbausteinen oder Ordnern den QuickSnapshot mit genau diesen Datenbausteinen, liest alle Werte und bietet *Speichern unter* an.
- **Woher die Werte kommen:** Welche Variablen remanent sind, liest PLC# aus dem TIA-Projekt, und zwar alle DB-Elemente mit Remanenz *Retain*. Die Werte liest es über OPC UA. Die CPU muss dafür den OPC-UA-Server aktiv haben, und die Elemente müssen „Erreichbar aus HMI/OPC UA“ sein; andere werden übersprungen und gezählt.
- **Datei:** Die CSV enthält zusätzlich `# Platform`, `# Plc` und `# Kinds` sowie die Spalte `Kind`. Eine Siemens-Datei lässt sich nur mit einem TIA-Projekt vergleichen, eine TwinCAT-Datei nur mit einem TwinCAT-Projekt.
- Remanente Merker sind noch nicht enthalten, nur Datenbausteine.

## Vergleich

- Spalten: Häkchen, Symbol, Typ, **Ist** (Steuerung), **Soll** (Datei), Status und Ergebnis des letzten Schreibens.
- Status: *Gleich*, *Abweichend*, *Symbol fehlt* (nicht persistent oder nicht mehr in der Steuerung), *Typ geändert*, *Ungültiger Wert* (Dateiwert passt nicht zum Typ). Verglichen werden Werte, nicht Texte (`16#FF` ist gleich `255`); REAL/LREAL mit relativer Toleranz 1e-6.
- *Nur Abweichungen* ist vorgewählt, *Alle* zeigt auch gleiche Zeilen. Abweichende Zeilen sind vorausgewählt, andere Zeilen lassen sich nicht wählen.
- **Ausgewählte schreiben** fragt zuerst nach (Anzahl, Ziel, Sicherheitshinweis) und schreibt die Dateiwerte dann einmalig in die Steuerung. Danach werden die Werte neu gelesen und verglichen; das Ergebnis je Zeile bleibt sichtbar.

## Snapshots vergleichen

- **Vergleichen** in der Werkzeugzeile vergleicht zwei Snapshots ohne Steuerung: links der geladene Snapshot (oder eine Datei über den Ordner-Knopf), rechts eine CSV-Datei. Der Knopf zwischen den Seiten tauscht sie.
- Die Tabelle zeigt Status, Symbol, Typ, Wert links und rechts sowie den Kommentar. Status: *Abweichend*, *Fehlend* (nur links), *Zusätzlich* (nur rechts), *Typ geändert* und *Gleich*.
- Chips mit der Anzahl je Status filtern die Tabelle (*Gleich* ist zunächst aus), dazu ein Textfilter. *Strg+C* kopiert die markierten Zeilen.

## Gut zu wissen

- Ohne die Bestätigung wird nichts geschrieben. Nur fortfahren, wenn die Maschine in einem sicheren Zustand ist.
- Datumstypen (DT, DATE, TOD) werden als Text verglichen und nicht geschrieben.
- Kommentare verschachtelter Elemente werden nicht gelesen; die Kommentarspalte zeigt den Kommentar des Symbols selbst.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal (Companion)
