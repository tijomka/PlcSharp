<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# TIA Portal Explorer

[← Zurück zu PLC#](../../README.de.md) · [English](TiaExplorer.md)
<!-- summary: Bausteine, Datentypen und Variablen eines laufenden TIA Portals durchsuchen und SCL im schnellen Editor bearbeiten. -->

Verbindet sich über TIA Openness mit einem laufenden TIA Portal und zeigt Bausteine, PLC-Datentypen und Variablen. SCL-Bausteine lassen sich im schnellen Editor bearbeiten und zurück nach TIA übertragen – inklusive Übersetzen.

## Voraussetzungen

- TIA Portal (V20) mit Openness ist installiert.
- Der Windows-Benutzer ist Mitglied der Gruppe **Siemens TIA Openness** (danach einmal ab- und wieder anmelden).
- TIA Portal läuft und hat ein Projekt geöffnet – oder du öffnest die Projektdatei direkt (siehe unten).

## So geht's

1. **Öffnen:** *PLC# → TIA Portal Explorer* (Visual Studio) oder in der Companion.
2. **Verbinden:** TIA-Version und Instanz wählen, *Verbinden* klicken und den Openness-Zugriff in TIA bestätigen.
3. **Baustein öffnen:** Doppelklick auf einen SCL-Baustein, DB oder Datentyp. Er wird in den Arbeitsordner `%LocalAppData%\PlcSharp\Tia\…` exportiert und im Editor geöffnet.
4. **Bearbeiten:** In Visual Studio mit Hervorhebung, IntelliSense (`#` lokale Variablen, `"` globale Symbole, `.` Mitglieder) und Fehlerprüfung beim Tippen.
5. **Speichern = Übertragen:** `Strg+S` prüft den Code, importiert ihn in TIA und übersetzt ihn. Meldungen erscheinen in der Fehlerliste und im Ausgabebereich *PLC# TIA Portal*. In der Companion: *Nach TIA importieren*.
6. **Neuer Baustein:** *Neuer Baustein* wählt Typ (FB, FC, DB, UDT) und Namen, legt eine Vorlage an und öffnet sie. Beim ersten Speichern entsteht der Baustein in TIA.
7. **Online-Modus:** Der Online-Schalter vergleicht alle Bausteine offline mit der PLC (TIA-Verbindung wie in TIA eingestellt): grüner Punkt = gleich, Kreis blau-orange = unterschiedlich, blau-orange ungefüllt = online nicht vorhanden. Ordner zeigen, ob darin etwas abweicht. Der Pfeil daneben vergleicht erneut. Der Schalter steht auch im Projektbaum der Companion.

## Ohne TIA-Oberfläche: Projektdatei öffnen

Der Ordner-Knopf neben *Aktualisieren* wählt eine Projektdatei (`.ap20` …). PLC# startet TIA Portal unsichtbar im Hintergrund und öffnet das Projekt – das dauert beim ersten Mal 20–60 Sekunden, spart danach aber die volle TIA-Oberfläche. Zuletzt verwendete Projektdateien stehen in der Instanzliste („TIA V20 · Linie3 · Projektdatei“); in der Companion wird die Datei des gewählten TIA-Projekts vorgeschlagen.

- **Gespeichert wird automatisch** nach jedem Import, neuen Baustein und Übersetzen – ohne Oberfläche kann das sonst niemand.
- *Trennen* schließt das Projekt und beendet das unsichtbare TIA.
- Ist das Projekt schon in einem laufenden TIA offen, verbindet sich PLC# mit diesem.
- Nicht möglich: Projekte mit Benutzerverwaltung (UMAC), Archive (`.zap20`) und Projekte älterer TIA-Versionen (vorher in TIA hochrüsten).

## Sicherheit

- Wurde der Baustein inzwischen in TIA geändert, fragt PLC# vor dem Überschreiben nach.
- Ist die PLC online verbunden, wird vorher gefragt, ob die Verbindung getrennt werden soll – sonst lässt TIA den Import nicht zu.
- Bei lokalen Syntaxfehlern wird nicht importiert (abschaltbar unter *Extras → Optionen → PLC# → General → TIA Portal*).
- Know-how-geschützte Bausteine und KOP/FUP lassen sich nicht öffnen.

## Gut zu wissen

- Openness läuft in einem eigenen Hilfsprozess. Stürzt er ab, bleiben Visual Studio und die Companion offen; einfach neu verbinden.
- TIA drängt sich beim Import in den Vordergrund. PLC# holt danach den Editor wieder nach vorn (in VS abschaltbar: Option *Return focus after import*).

> Edition: Ultimate · Umgebung: Siemens TIA Portal
