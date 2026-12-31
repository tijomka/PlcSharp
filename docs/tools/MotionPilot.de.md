<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# MotionPilot

[← Zurück zu PLC#](../../README.de.md) · [English](MotionPilot.md)
<!-- summary: Achsen in Betrieb nehmen und analysieren, Siemens-Technologieobjekte über OPC UA und TwinCAT-NC-Achsen über ADS: Status, Online-Konfiguration, drei Scopes mit berechneten Werten und Steuertafel über den Achs-FB. -->
<!-- edition: Ultimate | Status, Konfiguration und Live-Werte der Achsen, Scopes und XY-Diagramm, Lasterkennung, Steuertafel mit Tippen, Positionieren und Sequenz -->
<!-- remote: Status, Werte und die Steuertafel: Tippen, Positionieren und Sequenzen nur, solange zwei Tasten gehalten sind. Geschwindigkeit, Beschleunigung, Verzögerung und Ruck als Slider oder Eingabefeld. Endlos ist gesperrt. -->

Inbetriebnahme und Analyse von Achsen: Siemens-Technologieobjekte (TO: Positionier-, Gleichlauf- und Drehzahlachsen) über OPC UA und TwinCAT-NC-Achsen über ADS. MotionPilot liest die ganze Achse und zeigt Status, Konfiguration und Live-Werte. Bis zu drei Scopes zeichnen beliebige Werte der Achse und berechnete Werte wie die Lastmasse einer Vertikalachse auf. Die Steuertafel bewegt die Achse über einen kleinen Achs-FB in deinem Projekt.

## Voraussetzungen

- Siemens: S7-1500 mit OPC-UA-Server und eine gespeicherte OPC-UA-Verbindung (*SPS-Verbindungen*). Der TO-DB muss aus HMI/OPC UA erreichbar sein (Standard).
- Beckhoff: TwinCAT 3 mit NC PTP im Run-Modus und eine gespeicherte ADS-Verbindung zum SPS-Projekt (z. B. Port 851). Die Achswerte liest MotionPilot direkt aus der NC.
- Für die Steuertafel: der Achs-FB `FB_PlcSharp_MotionPilot` im Projekt, je Achse eine Instanz, zyklisch aufgerufen (Siemens z. B. im OB1 oder im MC-Servo-nahen OB; TwinCAT mit der Bibliothek Tc2_MC2).

## So geht's

1. **Achsen suchen:** In der Companion im Projektmappen-Explorer unter der SPS-Verbindung auf *MotionPilot* klicken und *Achsen suchen* (auch im Menü *Projekt* → *MotionPilot: Achsen suchen*). In Visual Studio/XAE *MotionPilot* öffnen und dort die Verbindung wählen. Die gefundenen Achsen stehen mit ihrer Art (Positionier-, Gleichlauf-, Drehzahlachse, NC-Achse) im MotionPilot-Tab und im Projektbaum unter der Verbindung, unabhängig vom TIA-Projekt und ohne TIA Portal.
2. **TO öffnen:** Doppelklick auf ein TO im Projektbaum oder Klick in der Liste des MotionPilot-Tabs öffnet das TO in einem **eigenen Tab**. Tabs lassen sich nebeneinanderlegen oder abdocken, um mehrere Achsen gleichzeitig zu beobachten. Findet die Suche ein TO nicht, den DB-Namen (z. B. `TO_Achse_X`) von Hand eingeben und *Öffnen*.
3. **Online:** Ein neu geöffneter Tab geht gleich online: Er liest das TO einmal ganz (alle Werte) und danach zyklisch die angezeigten Werte. Der Online-Schalter trennt bzw. verbindet wieder, *Neu lesen* (Pfeile) aktualisiert die Konfiguration. Ein Tab im Hintergrund pausiert und deaktiviert die Steuertafel; nach dem Neustart kommen die Tabs offline wieder.
4. **Drive:** Die Tabs oben: *Drive*, *Scope*, *Konfiguration*, *Alle Werte*. *Drive* zeigt oben die Steuertafel und darunter Kacheln für Position, Geschwindigkeit, Beschleunigung, Schleppabstand (Balken gegen Warn- und Fehlergrenze), Restweg, Drehzahl, Moment und Override; Status-, Fehler- und Warnbits als Leuchten; Antriebs- und Geberwerte (Temperaturen, Ströme, Auslastung …) werden am Namen erkannt.
5. **Berechnete Werte:** Motordrehzahl, Lastkraft, Lastmoment, **Masse in kg und g**, mechanische Leistung, effektives Kv sowie Auslastung von Geschwindigkeit und Schleppabstand. Die Formel steht im Tooltip. Quelle von Moment/Kraft wählen und ob sie last- oder motorseitig ist (motorseitig wird mit Übersetzung, Steigung und Wirkungsgrad des TOs umgerechnet).
6. **Lasterkennung:** *Lasterkennung* sammelt die Kraft je Richtung, solange die Achse mit konstanter Geschwindigkeit fährt, z. B. mit der *Sequenz*. Ergebnis: Gewichtskraft, Reibung und Masse einer Vertikalachse.
7. **Konfiguration:** Seiten und Grafiken des TO-Konfigurators mit den Werten der CPU, nur lesend.
8. **Scopes:** 1, 2 oder 3 Scopes übereinander (Vorgabe 3). Werte aus der Liste links (Bewegung, berechnet, Antrieb, Statusbits und alle übrigen Werte des TOs) mit der Maus in einen Scope ziehen oder per Rechtsklick *In Scope 1/2/3*. Unter jedem Diagramm steht eine Tabelle: Häkchen blendet die Kurve aus und ein, daneben Aktualwert, ein Pfeil für die Richtung der letzten Änderung und der Vorwert; *×* entfernt den Wert. Zeilen lassen sich in einen anderen Scope ziehen (verschieben, mit Strg kopieren). Das Aufleuchten bei Änderungen schaltet der Knopf mit den Funken in der Werkzeugzeile ab, z. B. bei unruhigen Positionen. Fenster 2–300 s, Abtastzeit 1–1000 ms (Siemens ab 20 ms; bei TwinCAT ist der Takt der NC die Untergrenze, meist 2 ms), Pause und Leeren. Die Auswahl wird je Verbindung und TO gespeichert.
   - **X-Achse:** Über der Tabelle wählt der Knopf *X: Zeit* statt der fortlaufenden Zeit einen Wert als X-Achse (oder einen Wert auf den Knopf ziehen, oder Rechtsklick auf eine Zeile *Als X-Achse*). Der Scope wird dann ein XY-Diagramm, z. B. Schleppabstand über der Istposition: schwergängige Stellen und Schwingen beim Beschleunigen werden sichtbar. Der neueste Punkt ist als Kreis markiert; *Zeit als X-Achse* schaltet zurück.
9. **Alle Werte:** Alle Werte des TOs mit Einheit und Bedeutung, filterbar. Zeilen markieren und *In Scope 1/2/3*.
10. **Achs-FB:** Im Tab *Drive* speichert in der Instanzzeile der Steuertafel *Quelle speichern* den FB als SCL-Quelle; *In TIA importieren* legt ihn im offenen TIA-Projekt an und übersetzt ihn. Je Achse eine Instanz anlegen und mit dem TO an `io_axis` aufrufen. Gibt dein Programm die Achse mit eigenem MC_Power frei, schalte dessen `Enable` über `cmd.active` der Instanz ab: Die Steuertafel gibt erst 1 s nach *Freigabe* frei.
11. **Aktivieren:** Instanz-DB eingeben, Sicherheitshinweis bestätigen und *Aktivieren*. PLC# schreibt alle 250 ms ein Lebenszeichen; bleibt es länger als 1 s aus (offline, Verbindung weg, Programm geschlossen), hält der FB die Achse an. Die Betriebsarten lassen sich schon vorher umschalten, um die Bedienelemente anzusehen.
12. **Bedienen:** *Freigabe* (MC_Power), *Quittieren* (MC_Reset) und der rote **STOPP** (MC_Halt, auch `Esc`) sind immer da. Betriebsarten: Tippen mit federndem Schieberegler oder − / + halten, endlos + / −, Schritt ±1 (1 mm bzw. 1°, Schrittweite einstellbar; fährt beim Drücken los und hält beim Loslassen an, jedes Drücken ist ein neuer Schritt), absolut nur solange der grüne Play-Knopf gehalten wird (absolut mit einer Tabelle von Zielpositionen, *+* legt eine Zeile an), *Sequenz*: 2 bis 16 benannte Positionen mit eigener Geschwindigkeit, Beschleunigung, Verzögerung und Wartezeit nacheinander und endlos bis STOPP, mit gemessener Fahrzeit je Position und hervorgehobener laufender Zeile (nach einer neuen Version von PLC# den Achs-FB neu importieren), Referenzieren bzw. Istposition setzen. An Modulo-Achsen fahren Ziele ab der Modulo-Länge zusätzliche Umdrehungen: 361 bei 360 heißt Position 1 und eine Umdrehung mehr. Das Positionssymbol übernimmt die Istposition. Zahlen haben immer einen Dezimalpunkt, ein getipptes Komma wird ersetzt. Der Balken unter *Bewegung* läuft, solange die Achse fährt: nach rechts bei positiver, nach links bei negativer Richtung, schneller bei höherer Geschwindigkeit.
13. **Dynamik:** Geschwindigkeit, Beschleunigung, Verzögerung und Ruck als Textfeld und Schieberegler (bis zu den Grenzen des TOs); daneben steht die Hoch-/Rücklaufzeit bzw. Verrundungszeit, auch dort kann eingegeben werden. *Default* übernimmt die Dynamikvorgaben des TOs, ein Doppelklick auf einen Regler nur die eine.

## TwinCAT

- **Achs-FB einbauen:** *In PLC-Projekt einfügen* trägt FB und Datentypen in eine `.plcproj` ein (Ordner `PlcSharp`), *Dateien speichern* legt sie nur in einen Ordner. Beides geht auch ohne geöffnete Achse: Rechtsklick auf *MotionPilot* unter der Verbindung → *Achs-FB*. Danach in XAE je Achse eine Instanz anlegen und nach dem eigenen MC_Power aufrufen: `fb_pilot_x(io_axis := axis_x);`. Dein MC_Power sperren, solange die Tafel aktiv ist: `Enable := my_enable AND NOT fb_pilot_x.cmd.active`.
- **Instanz:** MotionPilot findet die Instanzen selbst und wählt die der Achse vor. Eine Instanz, die eine andere Achse steuert, wird abgelehnt.
- **Referenzieren:** Istposition setzen oder verschieben, aktiv mit Referenznocken (Eingang `calibration_cam` des FBs), Achse als referenziert setzen oder die Referenzierung löschen. Während der Nockensuche und nach ihrem Abbruch zeigt die Position „–“: die NC hat dann keinen Bezug.
- **Berechnete Werte:** Motordrehzahl, Last, Masse und Leistung gibt es nur bei Siemens, weil die NC keine Mechanikdaten kennt.

## Fehler in Klartext

MotionPilot zeigt zu jeder bekannten Fehlernummer einen Text: Technologie-Alarme mit ihrer Reaktion und Fehlerkennungen der Motion-Control-Bausteine bei Siemens, NC-Fehlercodes bei TwinCAT, z. B. „Fehler 0x4550 (17744): Schleppabstand zu groß“. Ursachen und Abhilfen stehen im Tooltip, wenn TIA Portal bzw. TwinCAT auf dem PC installiert ist.

## Hinweise

- Lesen schreibt nie. Die Steuertafel schreibt nur in die Instanz des Achs-FBs; Aktivieren, Freigabe, Parameter, Aufträge, Stopp und Quittieren stehen im Schreibprotokoll (nicht das Lebenszeichen und die Zwischenwerte beim Tippen).
- Du bist für alle Bewegungen verantwortlich. Zuerst an einer freien Achse testen; dein Programm darf die Achse nicht gleichzeitig ansteuern.
- Rechtsklick auf *MotionPilot* im Projektbaum: *Achsen neu suchen*, *Gefundene Achsen entfernen*, *Achs-FB* speichern oder ins Projekt übernehmen und *MotionPilot* für alle Verbindungen ausblenden (Menü *Projekt* → *MotionPilot im Projektbaum* blendet ihn wieder ein).
- In der Testversion läuft die Online-Ansicht je 60 s, die Steuertafel ist gesperrt.

---

> Edition: Ultimate · Umgebung: Siemens TIA Portal, TwinCAT 3
