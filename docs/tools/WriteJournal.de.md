<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Schreibprotokoll

[← Zurück zu PLC#](../../README.de.md) · [English](WriteJournal.md)
<!-- summary: Jeder Wert, den PLC# in eine Steuerung schreibt – mit Zeit, Tool, altem und neuem Wert; der alte Wert lässt sich per Klick wiederherstellen. -->
<!-- edition: Basic | Protokoll der Sitzung, alten Wert mit einem Klick zurücksetzen -->
<!-- edition: Pro | Verlauf über 30 Tage und CSV-Export -->

Listet jeden Wert, den PLC# in eine Steuerung schreibt: aus WatchTable, MiniScope, QuickDashboard, Baustein-Editor, Deklarationseditor, QuickSnapshot-Wiederherstellen und AI-Chat. Jeder Eintrag zeigt Zeit, Tool, Ziel, Variable, alten und neuen Wert und das Ergebnis.

## Voraussetzungen

- Schreibende Tools von PLC# in Visual Studio/XAE oder der Companion. Das Protokoll selbst braucht keine Verbindung.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *Beobachten und Steuern* → *Schreibprotokoll*, in der Companion unter *Beobachten und Steuern* → *Schreibprotokoll*.
2. **Lesen:** Der neueste Eintrag steht oben. Das Suchfeld filtert nach Variable, Ziel, Tool und Werten; `Esc` leert es. *Nur Fehler* zeigt fehlgeschlagene Schreibvorgänge.
3. **Zurücksetzen:** Eintrag wählen und den Blitz-Knopf klicken. Nach einer Rückfrage wird der alte Wert auf dasselbe Ziel zurückgeschrieben. Das Zurücksetzen erscheint als eigener Eintrag.
4. **Verlauf (Pro):** *Verlauf* zeigt die Schreibvorgänge der letzten 30 Tage aus Visual Studio/XAE und der Companion. Mit Pro wird jeder Schreibvorgang automatisch gespeichert.
5. **CSV (Pro):** *Export* speichert die angezeigten Einträge als CSV-Datei, z. B. für das Abnahmeprotokoll.
6. **Leeren:** *Leeren* leert die Liste dieser Sitzung. Gespeicherte Einträge bleiben.

## Hinweise

- Der alte Wert wird direkt vor dem Schreiben gelesen. Taster im QuickDashboard lassen das aus, damit sie ohne Verzögerung reagieren; ihre Einträge haben keinen alten Wert.
- Felder, Strukturen und Byte-Werte lassen sich nicht zurücksetzen.
- Zurücksetzen geht in der Sitzung, in der der Wert geschrieben wurde.

---

> Edition: Basic (Sitzung, Zurücksetzen) · Pro (Verlauf, CSV) · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
