<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Projektmappen-Explorer

[← Zurück zu PLC#](../../README.de.md) · [English](ProjectExplorer.md)
<!-- summary: Projekt einmal wählen – alle Tools arbeiten damit, ohne erneute Auswahl. -->
<!-- edition: Free | Ein TwinCAT- oder TIA-Projekt für alle Tools -->
<!-- edition: Pro | Mappen mit mehreren Projekten, Bausteine direkt öffnen -->

Zentrale Projektauswahl der Companion für Beckhoff und Siemens. Die Tools arbeiten direkt mit dem gewählten Projekt und den geöffneten Bausteinen – in der Companion auch ohne Siemens TIA Portal oder Beckhoff TwinCAT XAE.

## So geht's (Companion)

1. **Projekt wählen:** *Projekt öffnen…* (`.sln`, `.tsproj`, `.plcproj`, TIA `.ap20` …) oder *Ordner…*. Alternativ unter *Laufende TIA-Instanzen* auf *Übernehmen* klicken.
2. **Projektbaum:** TwinCAT-Projekte erscheinen wie in XAE: Projektmappe → TwinCAT-Projekt → SPS-Projekt → Ordner, POUs, DUTs, GVLs, Tasks; unter einem POU seine Methoden, Aktionen und Properties. Über *Filtern…* findest du Objekte schnell; Doppelklick zeigt die Datei im Explorer.
3. **Menü Projekt:** Öffnen, Ordner, *Zuletzt verwendet* (Rechtsklick: anheften oder aus der Liste entfernen – am Projekt wird nichts gelöscht), Projekt hinzufügen, Mappe speichern, Neu laden und Schließen. Mappen mit mehreren Projekten gibt es ab Pro.
4. **Tools:** Geöffnete Tools folgen dem Projektwechsel sofort. Die Statusleiste zeigt das aktuelle Projekt.

## Hinweise

- Der Explorer liest nur und ändert keine Projektdateien.
- Bei TIA-Projekten zeigt der TIA Explorer den Inhalt – die passende TIA-Instanz und Version werden dort automatisch gewählt.
- Schreibgeschützte TIA-Projekte öffnet TIA Portal nur mit Oberfläche: Projekt zuerst in TIA öffnen, dann *Verbinden*.
- Gemerkt werden bis zu 15 Projekte, angeheftete zusätzlich.

> Edition: alle (frei, ein Projekt); Mappe mit mehreren Projekten und Bausteine öffnen ab Pro · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
