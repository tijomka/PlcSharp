<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickScope

[← Zurück zu PLC#](../../README.de.md) · [English](QuickScope.md)
<!-- summary: SPS-Signale über ADS oder OPC UA mit Trigger und Cursorn aufzeichnen und auswerten – ohne XAE, TIA Portal oder Scope-Lizenz. -->

SPS-Variablen aufzeichnen und auswerten, ohne TwinCAT XAE oder TIA Portal und ohne deren Scope-Lizenzen: Beckhoff über ADS, Siemens S7-1200/1500 über OPC UA.

## So geht's

1. **Öffnen:** In der Companion unter *Inbetriebnahme* → *QuickScope*. Beim Öffnen wird das zuletzt benutzte Projekt geladen.
2. **Projekt und Scopes:** Links steht das Projekt mit seinen Scopes, darunter jeweils die Aufnahmen. *+* legt einen Scope an, das Kontextmenü dupliziert, benennt um (F2) und löscht (Entf). Ein Doppelklick auf den Projektnamen benennt das Projekt um.
3. **Einstellungen:** Links unter dem Projekt stehen die Einstellungen des gewählten Scopes: Steuerung, Abtastzeit (ms), Aufnahmelänge (s), sichtbares Fenster während der Aufnahme (s) und Trigger. Ein anderer Scope oder ein geöffnetes Projekt zeigt dessen Werte. Bei ADS unter 20 ms kommen Notifications mit dem Zeitstempel der Steuerung zum Einsatz, bei OPC UA sind es mindestens 50 ms.
4. **Variablen:** In der letzten Tabellenzeile *Variable hinzufügen …* den Namen eintippen: Vorschläge aus der Steuerung erscheinen wie IntelliSense (OPC UA lädt beim ersten Klick in die Zeile). Pfeiltasten wählen, Enter oder Tab fügt dem aktiven Diagramm hinzu, Esc schließt die Liste. Variablen lassen sich auch per Drag & Drop auf ein Diagramm ziehen, z. B. aus TIA Portal, dem Deklarationseditor oder einem Editor. Bis zu 20 Variablen je Scope.
5. **Diagramme:** Die Werkzeugzeile ist kompakt: ☰ öffnet das Projektmenü, daneben Aufnehmen, *YT/XY*, die Anordnung und *+* für ein weiteres Diagramm. Die Anordnungsknöpfe ordnen sie übereinander oder nebeneinander an. *YT* zeigt Werte über der Zeit, *XY* Werte über einem X-Signal (Auswahl im Kopf jedes Diagramms). In der Tabelle wählt man je Serie das Diagramm und die Y-Achse (Y1 … Y4); BOOL-Variablen landen automatisch auf Y4.
6. **Aufnehmen:** *Aufnehmen* startet, *Stopp* beendet und legt die Aufnahme im Baum ab. Ohne Trigger werden rollierend die letzten *Länge* Sekunden gehalten.
7. **Trigger:** In den Einstellungen links *Trigger* einschalten, dann Variable (eine Serie wählen oder eine Variable hineinziehen), Bedingung (Schwelle über-/unterschritten, BOOL wird TRUE/FALSE), Schwelle, Vortrigger in % und Modus. *Einmalig* beendet die Aufnahme nach dem Nachlauf; *Wiederholt* legt bei jeder Auslösung eine weitere Aufnahme ab, bis *Stopp*.
8. **Auswerten:** Der Umschalter *Zoom / Verschieben* legt die linke Maustaste fest: im Zoom ein Rechteck aufziehen (flach = nur Zeit, schmal = nur Y), beim Verschieben die Zeitachse ziehen (Strg auch Y). Mausrad zoomt die Zeit, Strg+Mausrad die Y-Achsen, die rechte Maustaste verschiebt immer, Doppelklick passt alles ein. Die **Zeitleiste** unter den Diagrammen zeigt die ganze Aufnahme, der helle Bereich ist der sichtbare Ausschnitt: ziehen blättert, an den Rändern ziehen zoomt, daneben klicken springt hin. *X-Cursor* und *Y-Cursor* blenden je zwei Messcursor ein (mit der Maus ziehen); ihr Etikett zeigt den Wert; die Zeile unter den Diagrammen zeigt Zeiten, Δt, 1/Δt und Δy, die Tabelle die Werte an beiden Cursorn, Δ sowie Min/Max/Mittel im sichtbaren Bereich.
   *Zoom zurück* (Pfeil neben Zoom/Verschieben) macht den letzten Zoom- oder Verschiebe-Schritt rückgängig, *Zoom zurücksetzen* passt alles ein.
9. **Farben:** Jede Serie bekommt automatisch eine freie Farbe; ein Klick auf den Farbpunkt wählt eine andere oder wieder *Automatisch*.
10. **Speichern und Export:** Änderungen und Aufnahmen werden automatisch gespeichert. *Speichern unter* exportiert das ganze Projekt mit Konfiguration und Aufnahmen als `*.plcscope`, *Öffnen* lädt es wieder. Eine Aufnahme lässt sich als CSV exportieren (Semikolon, Zeit relativ zum Trigger bzw. Start), die Diagramme als Bild in die Zwischenablage kopieren.
11. **Titel und Uhrzeit:** Doppelklick auf den Namen eines Diagramms (*D1* …) vergibt einen Titel. Der Uhr-Knopf neben *YT/XY* zeigt die Zeitachse als Datum und Uhrzeit statt Sekunden ab Start. *Diagramm* fügt ein weiteres Diagramm hinzu, das rote X entfernt eines.

## Berechnete Kanäle

In der Zeile *Variable hinzufügen …* eine Formel eingeben, z. B. `fDiff := MAIN.fIst - MAIN.fSoll` oder `= DERIV(MAIN.fPosition)`. Die Serie erscheint als *ƒ fDiff* und wird aus den aufgenommenen Variablen gerechnet, live und für vorhandene Aufnahmen.

- Rechenzeichen `+ - * / ^`, Klammern, Vergleiche `= <> < <= > >=` (Ergebnis 1 oder 0), `AND OR NOT`, Zahlen mit Punkt (`0.5`).
- Funktionen: `ABS`, `SQRT`, `SIN`, `COS`, `MIN(a, b)`, `MAX(a, b)`, `DERIV(x)` (Änderung je Sekunde), `INTEG(x)` (Integral über Sekunden), `AVG(x, n)` (Mittelwert der letzten n Werte), `EDGES(x)` (Anzahl steigender Flanken).
- Die Variablen der Formel werden mit aufgenommen und zählen zu den 20 Variablen. Berechnete Serien lösen keinen Trigger aus und können nicht in anderen Formeln verwendet werden.

## Referenzkurve und Toleranzband

Rechtsklick auf eine gute Aufnahme im Baum → *Als Referenz festlegen*. Jede andere Aufnahme des Scopes, auch die laufende, zeigt dann je Serie die Referenzkurve gestrichelt mit einem Toleranzband. Werte außerhalb des Bands sind rot markiert, die Spalte *Referenz* der Tabelle zeigt ✓ oder ✗ mit der Zeit der ersten Abweichung.

- Ausgerichtet wird am Trigger, ohne Trigger am Start der Aufnahmen.
- Die Toleranz steht in den Einstellungen links: ± absolut plus Prozent der Spanne der Referenzserie (Standard 5 %).

## Flugschreiber

Für seltene Fehler: Trigger einschalten, Modus *Wiederholt* wählen und unter *Behalten* festlegen, wie viele Aufnahmen bleiben sollen (ältere dieses Laufs werden entfernt). Dann *Aufnahme* starten und die Companion ruhig schließen: Sie läuft im Infobereich weiter.

- Die Statusleiste zeigt mit rotem Punkt, dass der Trigger aktiv ist und wie oft er ausgelöst hat; ein Klick öffnet QuickScope.
- Solange aufgenommen wird, gibt es ein eigenes Tray-Symbol mit rotem Punkt. Bei verstecktem Fenster meldet eine Sprechblase jede Auslösung; Rechtsklick beendet die Aufnahme.

## CSV importieren

*Datei › CSV importieren …* liest Zeitreihen aus einer CSV- oder Textdatei als Aufnahme: den eigenen CSV-Export, einen Export aus TwinCAT Scope View (Zeit/Wert-Paare je Kanal) oder Tabellen mit Zeit- bzw. Datumsspalte. Trennzeichen (`;`, Tab, `,`), Dezimalkomma und die Einheit der Zeitspalte (`[s]`, `[ms]` …) werden erkannt. Die Aufnahme lässt sich wie jede andere anzeigen, vergleichen und als Referenzkurve setzen; fehlende Kanäle werden im ersten Diagramm angelegt.

## Gut zu wissen

- Je Variable und Aufnahme höchstens 1 000 000 Werte (bei 1 ms also 1000 s).
- Während einer Aufnahme lassen sich Verbindung, Abtastung und Variablen nicht ändern.
- QuickScope liest nur, es schreibt nie in die Steuerung.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT (ADS), Siemens TIA Portal (OPC UA), Companion
