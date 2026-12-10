<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# LineId Cleaner

[← Zurück zu PLC#](../../README.de.md) · [English](LineIdCleaner.md)
<!-- summary: Entfernt die LineIds-Blöcke, die TwinCAT bei jedem Übersetzen schreibt – Git-Diffs zeigen nur echte Änderungen. -->

TwinCAT schreibt beim Übersetzen und Online-Ändern `LineIds`-Blöcke in die SPS-Dateien. Sie ändern sich ständig und blähen Diffs und Merge-Konflikte auf. Der LineId Cleaner entfernt sie, ohne sonst etwas an den Dateien zu ändern.

## So geht's

1. **Öffnen:** *PLC# → LineId Cleaner* (Visual Studio, XAE Shell) oder in der Companion.
2. **Prüfen:** Projektordner wählen (in VS ist die Projektmappe vorbelegt) und *Prüfen* klicken. Die Liste zeigt jede Datei mit der Anzahl der LineId-Blöcke.
3. **Bereinigen:** *Bereinigen* entfernt die Blöcke. Kodierung, Zeilenenden und BOM bleiben unverändert.
4. **Committen:** Danach zeigt Git nur noch echte Änderungen.

## Gut zu wissen

- Am besten direkt vor jedem Commit ausführen.
- Geöffnete TwinCAT-Editoren vorher schließen, sonst fragt TwinCAT nach dem Neuladen.
- TwinCAT erzeugt die LineIds beim nächsten Übersetzen bzw. Download wieder. Das Projekt übersetzt danach ohne Fehler.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
