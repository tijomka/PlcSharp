<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Performance-Analysis

[← Zurück zu PLC#](../../README.de.md) · [English](PerformanceAnalysis.md)
<!-- summary: Viele Schrittketten parallel messen: Schrittzeiten, Zykluszeit, Takte pro Minute und der Engpass der Anlage im Funnel-Chart. -->

Eine erweiterte Beobachtungstabelle für Schrittketten, in Visual Studio/XAE und in der Companion. Sie zeichnet beliebig viele Schrittketten („Abläufe“) gleichzeitig auf, misst die Zeit jedes Schritts und die Zykluszeit und zeigt die Takte pro Minute. Der Funnel-Chart rechts neben den Abläufen macht den Engpass (Bottleneck) der Anlage sichtbar: je enger der Kanal, desto weniger Takte schafft die Station.

## Voraussetzungen

- TwinCAT über ADS (Visual Studio/XAE: das TwinCAT-Projekt der aktiven Datei; Companion: eine gespeicherte ADS-Verbindung) oder Siemens S7-1200/1500 über OPC UA (Companion, gespeicherte Verbindung).
- Je Schrittkette eine Variable mit der Schrittnummer (ganze Zahl). Code in der Steuerung ist nicht nötig.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *Performance Analysis*, in der Companion unter *Inbetriebnahme* → *Performance-Analysis*.
2. **Analyse anlegen:** In der Liste links (Umschalter am Anfang der Werkzeugzeile) legt `+` eine Analyse an. Rechts in den Eigenschaften stehen Name, Zielsteuerung, Beschreibung, die Abtastzeit (Standard 50 ms) und die Schichtdauer für die Hochrechnung (Standard 480 min). Analysen lassen sich in Ordnern sortieren und per Maus verschieben.
3. **Abläufe hinzufügen:** *Ablauf* legt eine Schrittkette an; alternativ eine Variable aus Editor, Deklaration oder TIA Portal auf die Liste ziehen. In den Eigenschaften des Ablaufs die **Schrittvariable** eintragen.
4. **Trigger festlegen:** Ein Trigger markiert einen Takt, z. B. „Teil fertig“. Ausdrücke wie im QuickDashboard mit Variablen in geschweiften Klammern, z. B. `{MAIN.fbStation.nStep} = 100` oder `{MAIN.bTeilFertig} AND {MAIN.bAuto}`. Jede steigende Flanke eines aktiven Triggers beendet einen Zyklus. Mehrere Trigger gelten als ODER, jeder zählt seine Flanken. Das Häkchen links schaltet einen Trigger ab. Rechts im Ausdrucksfeld öffnet `…` den Ausdruckseditor mit Variablenauswahl und Online-Test.
5. **Init-Trigger (optional):** Solange er wahr ist (z. B. `{MAIN.fbStation.nStep} = 0` oder die Grundstellung), wird der laufende Zyklus verworfen. Störungen und Grundstellungsfahrten verfälschen so die Taktzeit nicht. Die bisherige Statistik bleibt.
6. **Aktiv und Pausen (optional):** Der Ausdruck *Aktiv* über dem Init-Trigger schaltet die Messung des Ablaufs, z. B. `{MAIN.bAnlageLaeuft}`: Steht die Anlage, stehen auch die Zeiten und Trigger zählen nicht; der aktuelle Schritt wird weiter angezeigt. *Pausen* unter dem Init-Trigger halten Schritt- und Zykluszeit an, solange sie wahr sind, z. B. ein Warteschritt auf eine andere Station `{MAIN.fbStation.nStep} = 40`. Die Zeit wird nur eingefroren, nicht zurückgesetzt. Das Häkchen vor *Aktiv* bzw. *Init* schaltet den Ausdruck ab, ohne ihn zu löschen: Der Ablauf ist dann immer aktiv bzw. ein neuer Zyklus beginnt nur mit einem Trigger.
7. **Online:** Der Online-Schalter liest alle Variablen in der Abtastzeit. Jede gesehene Schrittnummer erscheint als Unterzeile des Ablaufs mit Anzahl, letzter und mittlerer Schrittzeit und ihrem Anteil am Takt. Der aktive Schritt ist grün. Die Ablaufzeile zeigt den aktuellen Schritt, den laufenden Zyklus, die mittlere Zykluszeit (Sekunden) und die **Takte pro Minute** (60 s / Zykluszeit), bei Bedarf *Inaktiv*, *Pause* oder *Init*. In den Eigenschaften zeigt eine Lampe vor jedem Ausdruck seinen Zustand (grün = wahr, grau = falsch); online sind die Einstellungen gesperrt (Pille *Gesperrt* neben dem Titel).
8. **Mittelwert:** In den Eigenschaften des Ablaufs legt *Mittelwert über* fest, über wie viele der letzten Zyklen gemittelt wird (Standard 10). Ø, Takte/min und der Funnel nutzen diesen Wert.
9. **Engpass finden:** Der Funnel-Chart scrollt mit der Liste. Seine Breite ist der Takt jedes Ablaufs im Verhältnis zum schnellsten; der langsamste ist rot markiert, ebenso sein Bereich, und steht unten in der Statuszeile mit den Teilen je Schicht. Der Trichter-Schalter blendet den Chart aus.
10. **Warten von Arbeit trennen:** In einer verketteten Linie haben alle Stationen denselben Takt, weil sie aufeinander warten. Rechtsklick auf eine Schrittzeile → *Schrittart* → *Wartet auf Teil* (Hungern) bzw. *Wartet auf Abnahme* (Blockiert) markiert Warteschritte (auch online). Die Spalte *Arbeit* zeigt dann die Anteile Arbeit, Hungern und Blockiert als Balken. Funnel und Engpass rechnen mit dem **Netto-Takt** (Takt ohne Warten): Der Engpass ist die Station, die am meisten arbeitet.
11. **Stillstand:** *Stillstand ab* in den Eigenschaften des Ablaufs (z. B. 30 s, 0 = aus). Hängt ein Arbeitsschritt länger, zählt das als Stillstand: Der Zyklus wird verworfen, die Schrittzeit zählt nicht, und die Zeile zeigt die Pille *Stillstand*. Das Ergebnis zeigt Anzahl und Dauer der Stillstände und die Verfügbarkeit. Warteschritte lösen keinen Stillstand aus.
12. **Streuung und Trend:** Die Spalten *P95* und *σ* zeigen, wie stark Zyklus- und Schrittzeiten schwanken (letzte 100 Werte); ein Ausreißer (über Ø + 3σ) färbt *Aktuell*. *Trend* zeichnet den Verlauf der letzten Werte. Das Diagramm-Symbol in der Werkzeugzeile blendet die Spalten aus.
13. **Zyklen ansehen:** Rechtsklick auf Ablauf oder Schritt → *Zyklen ansehen…* (oder der Knopf im Ergebnis) zeigt die letzten 50 Zyklen mit ihren Schritten. Der langsamste ist gewählt; rechts steht, welcher Schritt ihn langsam gemacht hat.
14. **Durchsatz:** Der Tooltip am Takt und das Ergebnis zeigen Teile pro Stunde und die Hochrechnung je Schicht (Schichtdauer × Verfügbarkeit).
15. **Bereiche:** *Bereich* (Ordner-Symbol) gruppiert Abläufe, z. B. nach Anlagenbereichen, auch verschachtelt. Abläufe per Maus auf die Bereichszeile ziehen; die Bereichszeile zeigt den Takt ihres langsamsten Ablaufs. `Entf` löst einen Bereich auf, die Abläufe bleiben. `Strg+C`/`Strg+V` kopiert ganze Bereiche samt Abläufen; die Kopie erscheint direkt unter dem gewählten Bereich.
16. **Ordnen, umbenennen und kopieren:** Abläufe per Maus umsortieren. `F2` oder ein zweiter, langsamer Klick auf die gewählte Zeile benennt Bereiche, Abläufe, Analysen und Ordner direkt in der Liste um (`Enter` übernimmt, `Esc` bricht ab). `Strg+C`/`Strg+V` kopiert Abläufe, auch in eine andere Analyse. In der Liste dupliziert `Strg+D` eine Analyse, `Strg+C`/`Strg+V` kopiert sie. Kopien beginnen ohne Messung, übernehmen aber die Schrittarten.
17. **Weitergeben:** *Exportieren* speichert eine Analyse oder einen ganzen Ordner samt Messung als `.plcperf`-Datei; *Importieren* oder das Ziehen einer solchen Datei nimmt sie auf. Das CSV-Symbol speichert die Messung als Tabelle für Excel (mit P95, σ, Ausreißern, Stillständen und Schrittart).

## Hinweise

- Die Messung bleibt beim Offline-Gehen und beim Schließen erhalten und wird automatisch gespeichert (online alle 5 s). *Zurücksetzen* löscht die Messung der Analyse, das Kontextmenü die eines Ablaufs.
- Zeiten sind auf etwa eine Abtastzeit genau. Für sehr kurze Schritte die Abtastzeit verkleinern (ab 20 ms).
- Ein rotes Warnsymbol am Ablauf zeigt fehlende Schrittvariable, ungültige Ausdrücke, fehlende Trigger oder nicht lesbare Variablen (Tooltip).
- Es wird nur gelesen, nie geschrieben.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
