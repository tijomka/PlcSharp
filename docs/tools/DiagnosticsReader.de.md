<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Diagnose-Leser

[← Zurück zu PLC#](../../README.de.md) · [English](DiagnosticsReader.md)
<!-- summary: S7-Diagnosepuffer und Meldungen sowie TwinCAT-Meldungsprotokoll und Alarme lesen – ohne TIA Portal oder XAE. -->
<!-- remote: Diagnosepuffer und Meldungen mit Suche und Langtext lesen und Einträge ins IBN-Protokoll übernehmen. -->

Liest den Diagnosepuffer und die anstehenden Meldungen einer S7-1500 über die Web API bzw. das Meldungsprotokoll und die aktiven Alarme des TwinCAT-EventLoggers über ADS – ohne TIA Portal oder XAE und ohne Engineering-Projekt. Die Texte kommen von der Steuerung. Nur lesend.

## So geht's (Companion)

1. **Steuerung:** *Lokal* (TwinCAT auf diesem PC) oder eine gespeicherte Verbindung wählen – TwinCAT über ADS, S7-1500 über die Web API (anlegen unter *SPS-Verbindungen*).
2. **Lesen:** Die Liste zeigt die neuesten Einträge zuerst: Zeit, Art (*Verlauf* bzw. *Anstehend*), Schwere (TwinCAT), Zustand (kommend/gehend, ausgelöst, quittiert …), Kennung, Quelle und Text. Langtext und Hilfe stehen im Tooltip.
3. **Neu seit letztem Lesen:** Einträge, die seit dem letzten Lesen derselben Steuerung dazugekommen sind, tragen einen blauen Punkt; der Chip *Neu* zeigt nur diese. Beim ersten Lesen ist nichts markiert.
4. **Filtern:** Suchfeld (Text, Details, Kennung, Quelle, Zustand), Chips *Verlauf* und *Anstehend*. `Esc` leert das Suchfeld, `Strg+C` kopiert markierte Zeilen.
5. **Weitergeben:** *Exportieren* speichert die angezeigten Einträge als CSV oder Markdown; *IBN-Protokoll* übernimmt sie als Notiz in die zuletzt geöffnete Maschinenakte (Ultimate).

## Hinweise

- **S7-1500:** Web API ab Firmware 3.0 (`DiagnosticBuffer.Browse`, `Alarms.Browse`), Webserver aktiv, Benutzer mit dem Recht *Diagnose lesen*. Bietet die CPU eine Methode nicht an oder fehlt das Recht, steht ein Hinweis über der Liste. Die Texte kommen in der Projektsprache, die zur Sprache von PLC# passt.
- **TwinCAT:** Für entfernte Steuerungen muss eine ADS-Route bestehen (siehe *ADS Route Doctor*). Gelesen werden höchstens 500 Einträge des Protokolls.
- Quittieren und Löschen des Puffers bietet der Diagnose-Leser bewusst nicht an.

> Edition: Pro · Umgebung: Siemens S7-1500 (Web API), Beckhoff TwinCAT (Companion)
