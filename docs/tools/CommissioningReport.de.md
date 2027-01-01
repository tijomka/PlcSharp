<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Abnahmeprotokolle

[← Zurück zu PLC#](../../README.de.md) · [English](CommissioningReport.md)
<!-- summary: Checklisten für FAT/SAT, deren Kriterien sich mit SPS-Variablen selbst prüfen – und der PDF-Bericht für den Kunden mit einem Klick. -->
<!-- remote: Prüfpunkte an der Anlage online prüfen und bestätigen, Notizen schreiben; außer Reichweite werden die Eingaben gesammelt und nachgereicht. -->

Protokolle für Inbetriebnahme und Abnahme (FAT/SAT): Prüfpunkte in Ordnern, Kriterien mit SPS-Variablen, Notizen – und daraus mit einem Klick ein PDF für den Kunden. Die Protokolle gehören zur PLC#-Projektmappe.

## So geht's

1. **Anlegen:** *Neues Protokoll*, dann rechts Bezeichnung, Maschine, Kunde, Seriennummer, Standort und Steuerungen eintragen. Je Anlage gehen mehrere Protokolle, z. B. Safety, FAT und Hardware-Check.
2. **Checkliste:** Links *Checkliste* und eine Vorlage (*Inbetriebnahme*, *Safety*, *FAT*, *Hardware-Check*) oder *Leere Checkliste* wählen. Darüber in der Mitte die SPS-Verbindung für die Kriterien.
3. **Aufbau:** Oben *Bearbeiten* einschalten. *Prüfpunkt* und Ordner anlegen, z. B. *Sicherheitsbereiche → Not-Halt-Kreis*, und per Ziehen sortieren. Die Nummern ergeben sich von selbst.
4. **Kriterien:** Prüfpunkt anklicken und rechts unter *Eigenschaften* Kriterien hinzufügen (nächster Abschnitt).
5. **Abnehmen:** Je Prüfpunkt den Status wählen und bei Bedarf einen Kommentar schreiben. Zeit und Bearbeiter stehen automatisch dabei.
6. **Ausgeben:** *PDF* mit Gesamtergebnis, Übersicht, Mängelliste und Unterschriftenfeld, *Markdown* oder *CSV* für Excel.

Alles wird automatisch gespeichert, Strg+Z nimmt Änderungen zurück. Ohne *Bearbeiten* ist der Aufbau gesperrt, damit sich beim Abnehmen nichts versehentlich ändert.

**Mehr Platz:** Die beiden Knöpfe am Ende der Symbolleiste blenden die Checklisten links und die Eigenschaften rechts aus.

**Mehrere Protokolle:** Im Projektmappen-Explorer geöffnet, bekommt jedes Protokoll sein eigenes Fenster, das sich abdocken lässt. In der Symbolleiste geht das mit dem Fenster-Symbol neben der Auswahl.

## Status und Zusammenfassung

| Status | Bedeutung |
|---|---|
| Offen | noch nicht geprüft |
| OK | abgenommen |
| Mit Mängeln | abgenommen, Mängel stehen im Kommentar |
| Nicht bestanden | Prüfung nicht bestanden |
| Nachprüfen | noch einmal zu prüfen, gilt als nicht abgeschlossen |
| N/A | nicht anwendbar oder nicht prüfbar |

- Der Kopf zeigt das Gesamtergebnis und die Anzahl je Status; ein Klick darauf filtert die Liste.
- Jede Gruppe lässt sich zuklappen und zeigt, wie viele Punkte darunter erledigt, mit Mängeln oder nicht bestanden sind.

## Punkte und Bereiche ausnehmen

Hat eine Anlage nur einen statt drei Sicherheitsbereichen: den Ordner wählen und rechts *Teil der Abnahme* ausschalten (oder Rechtsklick → *Von der Abnahme ausnehmen*). Das geht auch für einzelne Punkte und ganze Checklisten. Ausgenommenes zählt nicht und steht nicht im Bericht, die Nummern rücken auf. Eingeschaltet ist alles wieder da.

## Kriterien mit SPS-Variablen

Zuerst den *Typ* wählen: *Text zum Abhaken*, *Soll-Zustand*, *Ist- und Soll-Zustand*, *Wert* oder alles zusammen. Danach sind nur die passenden Felder zu sehen. Variablen stehen in geschweiften Klammern.

Jeder Prüfpunkt zeigt seine Kriterien als Tabelle. Der Kreis je Zustand ist grau und wird grün, sobald der Ausdruck erfüllt ist; der Tooltip zeigt den Ausdruck.

| Feld | Bedeutung | Beispiel Not-Halt |
|---|---|---|
| Name | Klartext für Protokoll und Kunde | Not-Halt-Relais |
| Ist-Zustand | gilt vor der Aktion | `{SAFETY.bRelay}` |
| Soll-Zustand | gilt danach | `NOT {SAFETY.bRelay}` |
| Name des Zustands | was er bedeutet, auch im Protokoll | *angezogen* und *abgefallen* |
| Wert, Einheit | Zahl oder Text für Anzeige und Protokoll | `{MAIN.fVelo}`, mm/s |
| Grenzen | kleinster und größter erlaubter Wert, auch nur eine Seite | max. 5 |

- **Ablauf:** Oben *Online* einschalten (gilt für alle offenen Prüfpunkte), Ist-Zustand herstellen und bestätigen, Aktion ausführen (Not-Halt drücken), Soll-Zustand bestätigen. Der Punkt ist damit OK, die Werte beider Momente stehen im Protokoll.
- **Rechnen und vergleichen:** z. B. `{MAIN.fVelo} > 95` als Ist- und `{MAIN.fVelo} = 0` als Soll-Zustand. Mit *Wert* kommen auch Barcodes oder Etikettentexte ins Protokoll.
- **Text zum Abhaken:** für alles ohne SPS-Variable, z. B. „Beschriftung vorhanden“.
- **Abgleich nicht zwingend erforderlich:** Die Kreise zeigen den Zustand weiter an, der Punkt lässt sich aber auch ohne sie abnehmen, z. B. nach einer Prüfung in der WatchTable. Im Bericht steht dann, dass ohne Abgleich geprüft wurde.
- **Nur zur Anzeige:** *Kriterien müssen erfüllt sein* ausschalten, dann lässt sich der Punkt immer abhaken.

PLC# liest dabei nur; in die Steuerung wird nie geschrieben.

## Abnahmelauf über eine Dauer

Für Prüfungen über Zeit, z. B. eine Stunde Produktion eines Formats. In den Eigenschaften des Prüfpunkts die *Dauer des Abnahmelaufs* eintragen (`60` = Minuten oder `01:30:00`), dann je Kriterium die *Auswertung* wählen:

| Beispiel | Wert | Auswertung | Grenzen |
|---|---|---|---|
| Taktleistung | `{MAIN.fRate}` | Mittelwert | min. 60 |
| Produzierte Teile | `{MAIN.nParts}` | Zuwachs (Zähler) | min. 1000 |
| Keine Störung | `{MAIN.bError}` | Darf nie auftreten | |
| Provozierte Störung wird erkannt | `{MAIN.nErrorId} = 17` | Muss auftreten | |
| Heiztemperatur | `{MAIN.fTemp}` | Mittelwert | 175 bis 185 |
| Verfügbarkeit | `{MAIN.nState} = 5` | Zeitanteil in % | min. 95 |

1. *Lauf starten*. Hat ein Kriterium einen Ist-Zustand (z. B. Automatik läuft), beginnt die Messung erst damit.
2. Zwischenwerte und Restzeit stehen am Prüfpunkt. Das Fenster darf zu sein, die Companion bzw. Visual Studio muss offen bleiben.
3. Nach dem Lauf *Bestätigen*. Ergebnis, Zeitraum und Unterbrechungen stehen im Protokoll.

Zeiten ohne Verbindung zählen nicht mit. PLC# liest alle 100 ms; sehr kurze Impulse besser in der SPS zählen.

## Weitergeben

- Im Projektmappen-Explorer stehen die Protokolle unter *Abnahmeprotokolle*, auf Wunsch in Ordnern. Rechtsklick → *Einzeln exportieren…* schreibt eine Datei `.plcsharp.xml`, *Protokoll importieren…* liest sie in einer anderen PLC#-Installation ein, ebenso eine `machine.json` früherer Versionen.
- **Vorlagen:** *Als Vorlage speichern* legt den Aufbau mit Kriterien als `*.checklist.json` in `%AppData%\PlcSharp\Checklists` ab.

## Mit der KI vorbereiten

Im AI-Chat oder über MCP (z. B. aus Claude Code mit Zugriff auf den SPS-Code): „Lege aus dem Safety-Programm ein Abnahmeprotokoll für alle Türen und Not-Halt-Taster an und prüfe die Variablen.“ Die KI legt Ordner, Prüfpunkte und Kriterien an und meldet Variablen, die es in der Steuerung nicht gibt. Abnehmen kann nur ein Mensch.

## Am Smartphone

In der App *PLC# Remote* das Protokoll wählen, an der Anlage Prüfpunkte online stellen und bestätigen. Alle Status, Kommentare und Abnahmeläufe gibt es auch dort. Sichtprüfungen und Status gehen auch außer Reichweite und werden nachgereicht (Seite *PLC# Remote-Control*).

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
