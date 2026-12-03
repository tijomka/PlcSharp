<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Projektmappen-Explorer

[← Zurück zu PLC#](../../README.de.md) · [English](ProjectExplorer.md)

Zentrale Projektauswahl der Companion für Beckhoff und Siemens. Das gewählte Projekt nutzen die Tools direkt – QuickSearch, LineId Cleaner, Target Inspector und TIA Explorer fragen nicht mehr selbst nach einem Ordner. Gemerkte Projekte bringen dich am nächsten Tag mit einem Klick wieder hinein.

## So geht's (Companion)

1. **Projekt wählen:** *Projekt öffnen…* (`.sln`, `.tsproj`, `.plcproj`, TIA `.ap20` …) oder *Ordner…*. Alternativ unter *Laufende TIA-Instanzen* auf *Übernehmen* klicken.
2. **Projektbaum:** TwinCAT-Projekte erscheinen wie in XAE: Projektmappe → TwinCAT-Projekt → SPS-Projekt → Ordner, POUs, DUTs, GVLs, Tasks; unter einem POU seine Methoden, Aktionen und Properties. Über *Filtern…* findest du Objekte schnell; Doppelklick zeigt die Datei im Explorer.
3. **Zuletzt verwendet:** Ein Klick öffnet das Projekt wieder. Mit der Pinnadel bleibt es dauerhaft oben; *Aus Liste entfernen* nimmt es nur aus der Liste – am Projekt wird nichts gelöscht.
4. **Tools:** Geöffnete Tools folgen dem Projektwechsel sofort. Die Statusleiste zeigt das aktuelle Projekt.

## Hinweise

- Der Explorer liest nur und ändert keine Projektdateien.
- Bei TIA-Projekten zeigt der TIA Explorer den Inhalt (Openness); die passende TIA-Instanz und Version werden dort automatisch gewählt.
- Gemerkt werden bis zu 15 Projekte, angeheftete zusätzlich.

> Edition: alle (frei); Bausteine öffnen ab Pro · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
