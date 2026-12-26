<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Projektmappen-Explorer

[← Zurück zu PLC#](../../README.de.md) · [English](ProjectExplorer.md)
<!-- summary: Projekte, Achsen, TCP/IP-Verbindungen und Beobachtungstabellen in einem Baum – ein Doppelklick öffnet, was du brauchst. -->
<!-- edition: Free | Ein TIA- oder TwinCAT-Projekt für alle Tools, dazu die Zweige der Tools je nach Edition -->
<!-- edition: Pro | Mappen mit mehreren Projekten, Bausteine direkt öffnen -->
<!-- remote: Zuletzt benutzte Projektmappen öffnen und mit laufenden TIA-Instanzen verbinden. -->

Der Baum der Companion für Siemens und Beckhoff. Oben stehen die Projekte: einmal gewählt, arbeiten alle Tools damit. Darunter folgen die Zweige **MotionPilot** (Achsen der Steuerungen), **Messenger** (Meldungen je Steuerung), **TCP/IP-Chat** (Geräte im Netzwerk) und **Beobachtungstabellen**. Ein Doppelklick öffnet jeden Eintrag in einem eigenen Tab.

## So geht's (Companion)

1. **Projekt wählen:** *Projekt öffnen…* (`.sln`, `.tsproj`, `.plcproj`, TIA `.ap20` …) oder *Ordner…*. Alternativ unter *Laufende TIA-Instanzen* auf *Übernehmen* klicken.
2. **Projektbaum:** TIA-Projekte zeigen nach *Verbinden* Hardware, Bausteine, Datentypen, Variablentabellen und Technologieobjekte. TwinCAT-Projekte erscheinen wie in XAE: Projektmappe → TwinCAT-Projekt → SPS-Projekt → Ordner, POUs, DUTs, GVLs, Tasks; unter einem POU seine Methoden, Aktionen und Properties. Doppelklick öffnet einen Baustein im Editor (Pro).
3. **MotionPilot:** Die über OPC UA gefundenen Technologieobjekte, je Verbindung mit ihrer Art. Doppelklick öffnet die Achse und geht online. Rechtsklick → *TOs suchen* füllt den Zweig, auch ohne TIA Portal.
4. **Messenger:** Meldungen und Ordner je Steuerungsverbindung. Doppelklick öffnet die Meldung, per Rechtsklick anlegen, duplizieren oder die Überwachung einschalten.
5. **TCP/IP-Chat:** Deine Geräte wie Scanner oder Drucker. Ein grüner Punkt heißt verbunden, ein gelber wartet auf das Gerät. Doppelklick öffnet den Chat; per Rechtsklick verbinden, trennen, *Ping*, bearbeiten oder eine Verbindung hinzufügen.
6. **Beobachtungstabellen:** Jede Tabelle hat ihr eigenes Fenster und ihre eigene SPS-Verbindung. Per Rechtsklick anlegen, importieren, umbenennen, duplizieren oder exportieren.
7. **Filtern:** *Filtern…* durchsucht alle Zweige. *X* oder `Esc` löscht den Filter, der Pfeil zeigt die zuletzt verwendeten.
7. **Menü Projekt:** Öffnen, Ordner, *Zuletzt verwendet* (Rechtsklick: anheften oder aus der Liste entfernen – am Projekt wird nichts gelöscht), Projekt hinzufügen, Mappe speichern, Neu laden und Schließen. Mappen mit mehreren Projekten gibt es ab Pro. Dort blendest du auch die drei Zweige ein und aus. Rechtsklick auf die freie Fläche unter dem Baum bietet dieselben Befehle wie die Menüleiste.
8. **Tools:** Geöffnete Tools folgen dem Projektwechsel sofort. Die Statusleiste zeigt das aktuelle Projekt.

## Hinweise

- Der Baum selbst liest nur. Geändert wird erst, wenn du es in einem geöffneten Tool oder über einen Befehl auslöst.
- TIA-Projekte: Die passende TIA-Instanz und Version werden automatisch gewählt. In Ordnern stehen zuerst OBs, dann FBs, FCs, DBs und zuletzt Unterordner, jeweils alphabetisch.
- Ist TIA nicht verbunden, öffnet ein Doppelklick den zuletzt geladenen Stand des Bausteins (Speichern ändert dann nur die Datei); gibt es keinen, erscheint ein Hinweis, zuerst zu verbinden.
- Schreibgeschützte TIA-Projekte öffnet TIA Portal nur mit Oberfläche: Projekt zuerst in TIA öffnen, dann *Verbinden*.
- Gemerkt werden bis zu 15 Projekte, angeheftete zusätzlich.

> Edition: alle (frei, ein Projekt); Mappe mit mehreren Projekten und Bausteine öffnen ab Pro · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
