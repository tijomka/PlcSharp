<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Projektmappen-Explorer

[← Zurück zu PLC#](../../README.de.md) · [English](ProjectExplorer.md)
<!-- summary: Eine Projektmappe mit SPS-Verbindungen, Beobachtungstabellen, Achsen, Meldungen, Projekten und Geräten – alles in einem Baum. -->
<!-- edition: Free | SPS-Verbindungen mit ihren Tools je nach Edition, dazu ein TIA- oder TwinCAT-Projekt für alle Tools -->
<!-- edition: Pro | PLC#-Projektmappen speichern und weitergeben, mehrere Projekte, Bausteine direkt öffnen -->
<!-- remote: Zuletzt benutzte Projektmappen öffnen und mit laufenden TIA-Instanzen verbinden. -->

Der Baum der Companion für Siemens und Beckhoff. Alles liegt in einer **PLC#-Projektmappe**. Darin stehen zuerst deine **SPS-Verbindungen**, darunter jeweils *Beobachtungstabellen*, *MotionPilot* und *Messenger* mit ihren Ordnern und Einträgen. Dann folgen die Projekte: einmal gewählt, arbeiten alle Tools damit. Zuletzt kommt der **TCP/IP-Chat** mit den Geräten im Netzwerk.

## So geht's (Companion)

1. **SPS-Verbindung:** Ein Klick auf ein Tool unter der Verbindung öffnet sein Fenster mit allen Ordnern und Einträgen dieser Steuerung. Ein Doppelklick auf einen Eintrag öffnet ihn direkt. Neue Verbindungen legst du im Tool *SPS-Verbindungen* an; ein Doppelklick auf eine Verbindung öffnet es.
2. **Anlegen und ordnen:** Tabellen, Meldungen und Ordner per Rechtsklick anlegen, umbenennen (`F2`) und löschen (`Entf`). Mit `Strg` und `Umschalt` mehrere wählen, durch Ziehen verschieben, auch zu einer anderen Verbindung. `Strg+Z` macht es rückgängig.
3. **Projekt wählen:** *Projekt öffnen…* (`.sln`, `.tsproj`, `.plcproj`, TIA `.ap20` …) oder *Ordner…*. Alternativ unter *Laufende TIA-Instanzen* auf *Übernehmen* klicken.
4. **Projektbaum:** TIA-Projekte zeigen nach *Verbinden* Hardware, Bausteine, Datentypen, Variablentabellen und Technologieobjekte. TwinCAT-Projekte erscheinen wie in XAE: Projektmappe → TwinCAT-Projekt → SPS-Projekt → Ordner, POUs, DUTs, GVLs, Tasks; unter einem POU seine Methoden, Aktionen und Properties. Doppelklick öffnet einen Baustein im Editor (Pro).
5. **MotionPilot:** Die gefundenen Achsen der Steuerung mit ihrer Art. Doppelklick öffnet die Achse und geht online. Rechtsklick → *Achsen neu suchen* füllt den Zweig, auch ohne TIA Portal.
6. **TCP/IP-Chat:** Deine Geräte wie Scanner oder Drucker. Ein grüner Punkt heißt verbunden, ein gelber wartet auf das Gerät. Doppelklick öffnet den Chat; per Rechtsklick verbinden, trennen, *Ping*, bearbeiten oder eine Verbindung hinzufügen.
7. **Filtern:** *Filtern…* durchsucht den ganzen Baum. *X* oder `Esc` löscht den Filter, der Pfeil zeigt die zuletzt verwendeten.
8. **Menü Projekt:** Projekte, Ordner und Projektmappen öffnen, *Zuletzt verwendet* (Rechtsklick: anheften oder aus der Liste entfernen – am Projekt wird nichts gelöscht), Projekt hinzufügen, Neu laden und Schließen. Mappen mit mehreren Projekten gibt es ab Pro. Dort blendest du auch die Tools unter den Verbindungen, Performance-Analysen, Abnahmeprotokolle und TCP/IP-Chat ein und aus. Rechtsklick auf die freie Fläche unter dem Baum bietet dieselben Befehle wie die Menüleiste.
9. **Tools:** Geöffnete Tools folgen dem Projektwechsel sofort. Die Statusleiste zeigt das aktuelle Projekt.

## PLC#-Projektmappe

- **Inhalt:** SPS-Verbindungen, Beobachtungstabellen, Dashboards, Performance-Analysen, Scopes mit allen Aufnahmen, Meldungen, Textlisten, Achsen, Abnahmeprotokolle und Verbindungen des TCP/IP-Chats. SPS-Projekte stehen nur als Pfad darin, ohne Quelltext. Tools wie Code-Snippets oder der Formatter arbeiten unabhängig davon.
- **Speichern:** Bis du eine Mappe speicherst, gehört alles zur Projektmappe dieses PCs. *Projekt › PLC#-Projektmappe speichern unter…* zieht sie um (ab Pro). Danach speichert PLC# jede Änderung von selbst.
- **Eine Datei oder ein Ordner:** Das wählst du im Speichern-Dialog beim Dateityp. Die einzelne Datei ist einfach weiterzugeben. Der Ordner enthält eine Datei je Tabelle, Dashboard oder Scope und eignet sich für Git. Sonderzeichen, die in Dateinamen nicht erlaubt sind, ersetzt PLC# nur im Dateinamen.
- **Exportieren:** *Projekt › PLC#-Projekt exportieren…* schreibt eine Kopie in einer der beiden Formen, dein Projekt bleibt geöffnet. So wechselst du auch zwischen Ordner und einzelner Datei.
- **Git:** Große Aufnahmen liegen in `Data\Recordings`. Sollen sie nicht mit, trage `Data/Recordings/` in die `.gitignore` ein.
- **Weitergeben:** Kopiere die Datei `Name.plcsharp` bzw. den ganzen Ordner, darin ist alles enthalten. Ein Doppelklick öffnet sie in der Companion. Adressen und Benutzernamen sind darin lesbar. Kennwörter bleiben auf deinem PC, auf dem anderen PC gibst du sie einmal neu ein.
- **Umbenennen:** `F2` auf der Mappe. Der Dateiname bleibt gleich.
- **Einzelne Tools weitergeben:** Der Knopf mit den Pfeilen neben der Hilfe eines Tools exportiert nur dessen Daten oder importiert sie aus einer solchen Datei oder einem ganzen PLC#-Projekt. Gleiche Einträge werden ersetzt, neue kommen dazu, gelöscht wird nichts.
- **Wechseln:** *PLC#-Projektmappe öffnen…* oder *Zuletzt verwendet*. Die Fenster der bisherigen Mappe werden geschlossen, Freigaben von Achsen zurückgenommen. In die Steuerung wird dabei nichts geschrieben.
- **Warnzeichen an der Mappe:** Die Datei ist gerade nicht erreichbar oder beschädigt. Deine Änderungen bleiben auf dem PC und kommen später dazu; der Grund steht im Tooltip.
- **Visual Studio und XAE:** Rechtsklick auf die Projektmappe von Visual Studio → *Hinzufügen › PLC#-Projektmappe hinzufügen…* oder *Vorhandenes Projekt*. Sie steht dann neben deinen C#-, TwinCAT-, HMI- oder Antriebsprojekten; ein Doppelklick öffnet das Tool. Ist eine andere Mappe geöffnet, fragt PLC# vor dem Wechsel. Läuft die Companion, bestätigst du ihn dort. Visual Studio lässt jeden Projektnamen nur einmal zu: Heißt schon ein TwinCAT-Projekt so, benennt *PLC#-Projektmappe hinzufügen…* die Datei nach Rückfrage in `Name.PLC#.plcsharp` um. Angezeigt wird weiter dein Projektname.

## Hinweise

- Der Baum ändert nichts in Projekten oder in der Steuerung. Das geschieht erst, wenn du es in einem geöffneten Tool oder über einen Befehl auslöst.
- Wird eine SPS-Verbindung gelöscht, bleiben ihre Tabellen und Meldungen unter *Verbindung nicht gefunden* stehen. Ziehe sie auf eine andere Verbindung, dann laufen sie wieder.
- TIA-Projekte: Die passende TIA-Instanz und Version werden automatisch gewählt. In Ordnern stehen zuerst OBs, dann FBs, FCs, DBs und zuletzt Unterordner, jeweils alphabetisch.
- Ist TIA nicht verbunden, öffnet ein Doppelklick den zuletzt geladenen Stand des Bausteins (Speichern ändert dann nur die Datei); gibt es keinen, erscheint ein Hinweis, zuerst zu verbinden.
- Schreibgeschützte TIA-Projekte öffnet TIA Portal nur mit Oberfläche: Projekt zuerst in TIA öffnen, dann *Verbinden*.
- Gemerkt werden bis zu 15 Projekte, angeheftete zusätzlich.

> Edition: alle (frei, ein Projekt); Projektmappe speichern, mehrere Projekte und Bausteine öffnen ab Pro · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
