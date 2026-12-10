<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Machine Backup

[← Zurück zu PLC#](../../README.de.md) · [English](MachineBackup.md)
<!-- summary: Bootordner einer TwinCAT-Steuerung mit einem Klick samt Prüfsummen sichern und bei Bedarf zurückspielen. -->

Sichert den Stand einer TwinCAT-Steuerung mit einem Klick: das komplette Boot-Verzeichnis (Boot-Projekt, Persistent-Daten `*.bootdata`, Konfiguration) wird per ADS gelesen und mit einer Prüfsumme (SHA-256) je Datei abgelegt. Backups lassen sich vergleichen und nach Bestätigung zurückspielen.

## So geht's (Companion)

1. **Steuerung:** AMS Net ID eintragen (leer = lokales System) und *Verbinden* – angezeigt werden Gerät, TwinCAT-Version und Zustand. Für entfernte Steuerungen muss eine ADS-Route bestehen.
2. **Ablage wählen:** Ordner für alle Backups, z. B. auf dem Netzlaufwerk oder in einem Git-Repository.
3. **Sichern:** Optional einen Kommentar eingeben (z. B. „nach FAT“) und *Backup erstellen*. Es entsteht ein Ordner `JJJJ-MM-TT_HHMMSS_<NetId>` mit `backup.json` und dem Unterordner `Boot`.
4. **Vergleichen:** Zwei Backups markieren (Strg+Klick) und *Vergleichen* – geänderte, hinzugekommene und entfernte Dateien.
5. **Prüfen:** Prüft, ob die Dateien eines Backups noch zu den gespeicherten Prüfsummen passen.

## Zurückspielen

1. Ein Backup markieren und *Zurückspielen…* wählen.
2. PLC# vergleicht das Backup mit der Steuerung und zeigt, welche Dateien **überschrieben** bzw. **angelegt** werden. Dateien, die nur auf der Steuerung liegen, bleiben unverändert – PLC# löscht nie Dateien. Hinweise (gelbes Dreieck) zeigen z. B. solche Dateien, einen fehlenden Config-Modus oder eine abweichende TwinCAT-Version.
3. Nach der Bestätigung wird zuerst der aktuelle Stand als Sicherheitsbackup (`…_before-restore`) gesichert, dann werden die Dateien geschrieben.
4. Jeder Lauf wird in `restore.log` im Ablageordner protokolliert.
5. TwinCAT danach neu starten, damit das zurückgespielte Boot-Projekt geladen wird.

> Die Steuerung sollte beim Zurückspielen im **Config-Modus** sein – PLC# warnt, wenn nicht.

## Hinweise

- Core-Dumps (`Plc\CoreDump`) werden standardmäßig ausgelassen.
- Das Backup ist ein Abbild der Dateien, kein TwinCAT-Projekt: zum Bearbeiten weiterhin das Projekt im Repository verwenden.

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT 3 (Siemens folgt)
