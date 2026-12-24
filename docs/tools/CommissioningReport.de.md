<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# IBN-Protokoll

[← Zurück zu PLC#](../../README.de.md) · [English](CommissioningReport.md)
<!-- summary: Maschinendaten, Checklisten und Notizen für FAT/SAT in einer Datei – und der PDF-Bericht für den Kunden mit einem Klick. -->
<!-- remote: Prüfpunkte an der Anlage bestätigen und Notizen schreiben; außer Reichweite werden die Eingaben gesammelt und nachgereicht. -->

Maschinenakte für Inbetriebnahme und Abnahme (FAT/SAT): Maschinendaten, Checklisten aus Vorlagen und Notizen an einer Stelle – und daraus mit einem Klick ein PDF-Protokoll für den Kunden.

## So geht's (Companion)

1. **Anlegen:** *Neu…* und einen Ordner für die Maschine wählen (z. B. im Projekt-Repository oder auf dem Netzlaufwerk). Dort entsteht `machine.json`. *Öffnen…* lädt eine vorhandene Akte.
2. **Kopfdaten:** Maschine, Kunde, Seriennummer, Standort und Steuerungen links eintragen.
3. **Checkliste:** Vorlage wählen und *Checkliste hinzufügen*. Mitgeliefert ist eine allgemeine IBN-Checkliste (Sicherheit, E/A, Steuerung, Antriebe, Funktion, Abschluss).
4. **Abarbeiten:** Je Prüfpunkt den Status per Chip setzen – *Offen*, *OK*, *Nicht OK*, *Entfällt* – und bei Bedarf eine Bemerkung schreiben. Zeitpunkt und Bearbeiter werden automatisch vermerkt. Die Filter *Offen* und *Nicht OK* zeigen, was noch zu tun ist.
5. **Notizen:** Rechts freie Notizen mit Zeitstempel, z. B. getauschte Teile oder Absprachen.
6. **Exportieren:** *PDF* erzeugt das Protokoll mit Kopfdaten, Checklisten, Notizen und Unterschriftenfeld. *Markdown* und *CSV* (für Excel) gibt es zusätzlich.

7. **Am Handy abhaken:** In der App *PLC# Remote* dieselbe Akte öffnen und an der Anlage bestätigen, auch außer Reichweite (Seite *Fernbedienung*).

Alles wird automatisch gespeichert – oben erscheint kurz „Gespeichert“ mit Häkchen.

## Eigene Vorlagen

- Eine fertige Checkliste über das Symbol *Als Vorlage speichern* sichern. Sie landet in `%AppData%\PlcSharp\Checklists`.
- Vorlagen sind JSON-Dateien `*.checklist.json` mit Abschnitten und Punkten. Liegen sie im Maschinenordner, werden sie für diese Maschine angeboten – so kann ein Team Vorlagen über das Repository teilen.

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
