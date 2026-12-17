<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Bibliotheks-Inventar

[← Zurück zu PLC#](../../README.de.md) · [English](LibraryInventory.md)
<!-- summary: Welche Bibliotheken die TwinCAT-SPS-Projekte in welcher Version verwenden – mit Abgleich über Projekte und mit dem lokalen Repository. -->

Zeigt, welche Bibliotheken die TwinCAT-SPS-Projekte in welcher Version einbinden, ob diese Versionen auf diesem Rechner installiert sind und wo Projekte voneinander abweichen – zum Beispiel vor dem Übergeben, Archivieren oder Aktualisieren einer Anlage. PLC# liest nur die Projektdateien; an den Projekten wird nichts geändert.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *Library Inventory*, in der Companion unter *Beckhoff TwinCAT* → *Bibliotheks-Inventar*. Das aktuelle Projekt (geöffnete Projektmappe bzw. aktives TwinCAT-Projekt) wird sofort gelesen.
2. **Vergleichen:** Mit *Ordner hinzufügen* weitere Ordner aufnehmen, etwa die Projekte anderer Anlagen. Jeder Ordner wird nach SPS-Projekten (`.plcproj`) durchsucht und bleibt gemerkt; `×` in der Liste links entfernt ihn wieder.
3. **Lesen:** Die Tabelle ist nach Bibliothek gruppiert. Der Kopf zeigt Firma, installierte Versionen und in wie vielen Projekten die Bibliothek vorkommt; jede Zeile zeigt Projekt, Art, eingestellte und aufgelöste Version und die Hinweise.
4. **Eingrenzen:** Filter über Bibliothek, Projekt und Version; *Nur Hinweise* zeigt nur Zeilen mit Hinweis.
5. **Exportieren:** *Export* speichert die angezeigten Zeilen als CSV.

## Hinweise

- **Nicht installiert** – die eingestellte Version (bei `*` überhaupt keine Version) fehlt im Repository dieses Rechners; das Projekt lässt sich hier so nicht übersetzen.
- **Immer neueste** – `*` nimmt die neueste installierte Version. Ein anderer Rechner kann damit eine andere Version verwenden; für reproduzierbare Stände eine feste Version einstellen.
- **Abweichend** – dieselbe Bibliothek wird in den Projekten in verschiedenen Versionen verwendet (Tooltip nennt die Versionen).
- **Neuere installiert** – eine feste Version ist älter als die neueste installierte.

## Gut zu wissen

- Platzhalter mit fester Auflösung zählen mit der festen Version. Interne Systembibliotheken (Firma „System“) werden nicht gelistet.
- Das Repository wird an den Standardorten von TwinCAT 3.1 gesucht (`C:\TwinCAT\3.1\…` und `C:\Program Files (x86)\Beckhoff\TwinCAT\3.1\…`). Weitere Repositories mit `+` in der Karte *Repository* hinzufügen (Ordner „Managed Libraries“). Ohne Repository entfallen die Hinweise *Nicht installiert* und *Neuere installiert*.
- Den Abgleich mit dem Zielsystem macht der Target Inspector.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
