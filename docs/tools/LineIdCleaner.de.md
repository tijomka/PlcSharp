<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# LineId Cleaner

[← Zurück zu PLC#](../../README.de.md) · [English](LineIdCleaner.md)
<!-- summary: Entfernt die LineIds-Blöcke, die TwinCAT bei jedem Übersetzen schreibt – Git-Diffs zeigen nur echte Änderungen. -->

TwinCAT schreibt beim Übersetzen und Online-Ändern `LineIds`-Blöcke in die SPS-Dateien. Sie ändern sich ständig und blähen Diffs und Merge-Konflikte auf. Der LineId Cleaner entfernt sie, ohne sonst etwas an den Dateien zu ändern.

## So geht's

1. **Öffnen:** *PLC# → TwinCAT → LineId Cleaner* (Visual Studio, XAE Shell) oder in der Companion.
2. **Prüfen:** Projektordner wählen (in VS ist die Projektmappe vorbelegt) und *Prüfen* klicken. Die Liste zeigt jede Datei mit der Anzahl der LineId-Blöcke.
3. **Bereinigen:** *Bereinigen* entfernt die Blöcke. Kodierung, Zeilenenden und BOM bleiben unverändert.
4. **Committen:** Danach zeigt Git nur noch echte Änderungen.

## Für Git einrichten

- **Projektdateien normalisieren:** TwinCAT schreibt die Variablen der Prozessabbilder in `.tsproj` und `.xti` beim Speichern in wechselnder Reihenfolge. Der Knopf sortiert sie nach Namen; Verknüpfungen bleiben erhalten. Das Projekt vorher in TwinCAT schließen.
- **.gitignore anlegen:** trägt erzeugte Ordner und Dateien (`_Boot/`, `_CompileInfo/`, `*.tclrs` …) ein, eigene Einträge bleiben. Bereits eingecheckte Dateien verfolgt Git weiter.
- **Vor jedem Commit bereinigen:** richtet einen Pre-Commit-Hook ein. Git entfernt dann LineIds und sortiert Projektdateien selbst, auch beim Commit aus Visual Studio. Gilt für dieses Repository auf diesem PC und braucht die Companion.
- **Team-Regeln…:** öffnet `.plcsharp\gitclean.json` im Repository. Eingecheckt gilt sie für alle:

```json
{
  "lineIds": true,
  "processImages": true,
  "workingFiles": true,
  "exclude": [ "Vendor/", "*.TcTTO" ]
}
```

- **Build-Server:** `PlcSharp.Companion.exe --gitclean --check <Ordner>` meldet mit Rückgabewert 1, dass etwas zu bereinigen ist; ohne `--check` wird bereinigt. Dafür ist keine Lizenz nötig. In PowerShell `| Out-Host` anhängen, damit sie auf das Ergebnis wartet.

## Gut zu wissen

- Ohne Hook am besten direkt vor jedem Commit ausführen.
- Einen Commit ohne Bereinigung erlaubt `git commit --no-verify`.
- Geöffnete TwinCAT-Editoren vorher schließen, sonst fragt TwinCAT nach dem Neuladen.
- TwinCAT erzeugt die LineIds beim nächsten Übersetzen bzw. Download wieder. Das Projekt übersetzt danach ohne Fehler.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
