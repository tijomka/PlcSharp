<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickScope

[← Zurück zu PLC#](../../README.de.md) · [English](QuickScope.md)
<!-- summary: Hochperformanter Scope für SPS-Signale über ADS oder OPC UA: per Drag & Drop aufzeichnen, mit Trigger, Cursorn und berechneten Werten auswerten. -->
<!-- remote: Aufnahmen starten, ansehen und mit Cursorn auswerten, Trigger einstellen. -->

Zeichnet SPS-Variablen direkt an der Steuerung auf und wertet sie aus, ohne Engineering-Projekt: Beckhoff über ADS, Siemens S7-1200/1500 über OPC UA.

## So geht's

1. **Öffnen:** *Beobachten und Steuern → QuickScope* in der Companion oder im PLC#-Menü von Visual Studio/XAE. Das letzte Projekt wird geladen.
2. **Scopes:** Links stehen die Scopes des Projekts mit ihren Aufnahmen. *+* legt einen Scope an; das Kontextmenü dupliziert, benennt um (`F2`) und löscht.
3. **Einstellungen:** je Scope Steuerung, Abtastzeit (ms), Aufnahmelänge (s), sichtbares Fenster (s) und Trigger. Bei ADS unter 20 ms kommen Notifications mit dem Zeitstempel der Steuerung zum Einsatz; OPC UA braucht mindestens 50 ms, kürzere Zeiten sind dort ausgegraut.
4. **Variablen:** in die Zeile *Variable hinzufügen …* tippen – Vorschläge kommen aus der Steuerung; `Enter` oder `Tab` übernimmt. Oder Variablen aus TIA Portal, Deklarationseditor oder einem Editor auf ein Diagramm ziehen. Bis 20 Variablen je Scope.
5. **Diagramme:** *YT* (über der Zeit) oder *XY* (über einem X-Signal), untereinander oder nebeneinander, Y-Achsen Y1–Y4 je Kurve (BOOL auf Y4). Doppelklick auf den Diagrammnamen vergibt einen Titel; der Uhr-Knopf zeigt Uhrzeit statt Sekunden.
6. **Aufnehmen:** *Aufnehmen* startet, *Stopp* legt die Aufnahme im Baum ab. Ohne Trigger werden die letzten *Länge* Sekunden gehalten.
7. **Trigger:** Variable, Bedingung (über/unter Schwelle, BOOL TRUE/FALSE), Schwelle, Vortrigger in % und Modus – *Einmalig* stoppt nach der Nachlaufzeit, *Wiederholt* legt je Auslösung eine Aufnahme ab.
8. **Auswerten:** Mausrad zoomt die Zeit, Strg+Mausrad die Y-Achsen, rechte Maustaste verschiebt, Doppelklick passt alles ein. *Zoom / Verschieben* legt die linke Maustaste fest. Die Zeitleiste darunter zeigt die ganze Aufnahme. X- und Y-Cursor zeigen Δt, 1/Δt, Δy sowie Min/Max/Mittel im sichtbaren Bereich.
9. **Speichern und Export:** Alles wird automatisch gespeichert. *Speichern unter* exportiert das Projekt als `*.plcscope`; Aufnahmen als CSV, Diagramme als Bild in die Zwischenablage.

## Berechnete Kanäle

Eine Formel in *Variable hinzufügen …* eingeben, z. B. `fDiff := MAIN.fActual - MAIN.fSet` oder `= DERIV(MAIN.fPosition)`. Sie wird live und für vorhandene Aufnahmen berechnet.

- Operatoren `+ - * / ^`, Vergleiche `= <> < <= > >=`, `AND OR NOT`, Klammern.
- Funktionen: `ABS`, `SQRT`, `SIN`, `COS`, `MIN(a, b)`, `MAX(a, b)`, `DERIV(x)`, `INTEG(x)`, `AVG(x, n)`, `EDGES(x)`.
- Die Variablen der Formel zählen zu den 20. Berechnete Kurven lösen keinen Trigger aus und stehen nicht in anderen Formeln zur Verfügung.

## Referenz und Toleranzband

Rechtsklick auf eine gute Aufnahme → *Als Referenz festlegen*. Andere Aufnahmen des Scopes zeigen sie dann gestrichelt mit Toleranzband (± absolut plus % der Spanne, Standard 5 %); Werte außerhalb sind rot, die Spalte *Referenz* zeigt ✓ oder ✗ mit dem Zeitpunkt der ersten Abweichung.

## Flugschreiber

Für seltene Fehler: Trigger an, Modus *Wiederholt*, unter *Behalten* die Anzahl der Aufnahmen festlegen, *Aufnehmen* starten und das Fenster schließen. QuickScope zeichnet im Infobereich weiter auf und meldet jede Auslösung.

## CSV importieren

*Datei › CSV importieren …* liest den eigenen CSV-Export, Exporte aus dem TwinCAT Scope View oder jede Tabelle mit Zeitspalte. Trennzeichen, Dezimalkomma und Zeiteinheit werden erkannt.

## Gut zu wissen

- Höchstens 1.000.000 Werte je Variable und Aufnahme (1000 s bei 1 ms).
- QuickScope liest nur; es schreibt nie in die Steuerung.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT (ADS), Siemens TIA Portal (OPC UA)
