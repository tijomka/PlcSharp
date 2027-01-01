<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Performance-Analysis

[← Zurück zu PLC#](../../README.de.md) · [English](PerformanceAnalysis.md)
<!-- summary: Viele Schrittketten parallel messen: Schrittzeiten, Zykluszeit, Takte pro Minute und der Engpass der Anlage im Funnel-Chart. -->
<!-- remote: Engpass, Takte und Schritte ansehen, die Messung starten und zurücksetzen. -->

Misst beliebig viele Schrittketten („Abläufe“) gleichzeitig: Zeit je Schritt, Zykluszeit und Takte pro Minute. Ein Funnel-Chart neben der Liste zeigt den Engpass der Anlage – je enger der Kanal, desto weniger Takte schafft der Ablauf dieser Station.

## Voraussetzungen

- TwinCAT über ADS (eine gespeicherte Verbindung, in Visual Studio/XAE auch das Projekt der aktiven Datei) oder Siemens S7-1200/1500 über OPC UA.
- Je Schrittkette eine Variable mit der Schrittnummer. Kein SPS-Code nötig.

## So geht's

1. **Öffnen:** *Erweiterungen → PLC# → Beobachten und Steuern → Performance Analysis* (Visual Studio/XAE) oder *Beobachten und Steuern → Performance-Analysis* (Companion).
2. **Analyse anlegen:** `+` in der Liste links. Eigenschaften: Name, Steuerung, Abtastzeit (Standard 50 ms) und Schichtdauer für die Hochrechnung (Standard 480 min).
3. **Abläufe hinzufügen:** *Ablauf* oder eine Variable auf die Liste ziehen, dann die **Schrittvariable** eintragen.
4. **Trigger festlegen:** Ein Trigger markiert einen fertigen Takt, z. B. `{MAIN.fbStation.nStep} = 100` oder `{MAIN.bTeilFertig} AND {MAIN.bAuto}`. Jede steigende Flanke beendet einen Zyklus; mehrere Trigger gelten als ODER. `…` öffnet den Ausdruckseditor mit Online-Test.
5. **Online gehen:** Jeder gesehene Schritt erscheint unter seinem Ablauf mit Anzahl, letzter und mittlerer Zeit und Anteil am Takt; der aktive Schritt ist grün. Die Ablaufzeile zeigt aktuellen Schritt, Zykluszeit und **Takte pro Minute**.

## Optionale Bedingungen

- **Init-Trigger:** Solange wahr (z. B. Grundstellung), wird der laufende Zyklus verworfen – Störungen und Referenzfahrten verfälschen die Zykluszeit nicht.
- **Aktiv:** misst nur, solange wahr, z. B. `{MAIN.bMachineRunning}`.
- **Pausen:** halten Schritt- und Zykluszeit an, solange wahr, z. B. beim Warten auf eine andere Station.
- **Stillstand ab:** Hängt ein Arbeitsschritt länger (z. B. 30 s), zählt das als Stillstand; der Zyklus wird verworfen und die Verfügbarkeit ausgewiesen.
- Das Häkchen vor einem Ausdruck schaltet ihn ab, ohne ihn zu löschen.

## Auswerten

- **Mittelwert über:** Anzahl der gemittelten Zyklen (Standard 10) für Ø, Takte/min und Funnel.
- **Engpass:** Der Funnel zeigt den Takt jedes Ablaufs im Verhältnis zum schnellsten; der langsamste ist rot markiert und steht mit Teilen pro Schicht in der Statusleiste.
- **Warten und Arbeit:** In einer verketteten Linie laufen alle Stationen im gleichen Takt. Wartende Schritte per Rechtsklick → *Schrittart* markieren (*Wartet auf Teil* / *Wartet auf Abnahme*). Die Spalte *Arbeit* trennt dann Arbeit, Warten auf Teil und Warten auf Abnahme; der Funnel nutzt den **Netto-Takt** ohne Wartezeit.
- **Streuung:** *P95*, *σ* und *Trend* über die letzten 100 Werte; Ausreißer (über Mittel + 3σ) sind eingefärbt.
- **Zyklen ansehen…:** die letzten 50 Zyklen mit ihren Schritten; der langsamste ist ausgewählt.
- **Durchsatz:** Teile pro Stunde und pro Schicht (Schichtdauer × Verfügbarkeit) im Tooltip und im Ergebnis.

## Ordnen

- **Projektmappe:** Deine Analysen stehen im Projektmappen-Explorer unter *Performance-Analyse*. Ein Doppelklick öffnet sie; in der Companion legst du sie dort auch an, benennst sie um und ziehst sie in Ordner.
- **Bereiche** gruppieren Abläufe, auch verschachtelt; die Bereichszeile zeigt ihren langsamsten Ablauf.
- `F2` benennt um, `Strg+C`/`Strg+V` kopiert Abläufe und Bereiche (auch in eine andere Analyse), `Strg+D` dupliziert eine Analyse. Kopien behalten die Schrittarten, aber keine Messung.
- *Exportieren* / *Importieren* als `.plcperf` (mit Messung); das CSV-Symbol exportiert die Tabelle für Excel.

## Hinweise

- Die Messung bleibt offline erhalten und wird automatisch gespeichert (online alle 5 s). *Zurücksetzen* löscht sie.
- Zeiten sind auf etwa eine Abtastzeit genau; für sehr kurze Schritte verkleinern (TwinCAT ab 1 ms, OPC UA ab 20 ms).
- Ein rotes Symbol am Ablauf nennt fehlende Variablen, ungültige Ausdrücke oder fehlende Trigger.
- **S7-GRAPH:** Ein gezogenes Glied einer GRAPH-Instanz (z. B. `"DB_Station".OFF_SQ`) wird zur Schrittvariable `"DB_Station".S_NO`. *Schrittnamen* (Ordner-Symbol im Eigenschaftenfeld des Ablaufs) lädt die Namen aus dem SimaticML-Export (`.xml`) des GRAPH-FB; die Schritte zeigen dann z. B. `Schritt 3 · Greifer zu`.
- Nur lesend: In die SPS wird nichts geschrieben.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
