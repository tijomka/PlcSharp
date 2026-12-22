<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# MotionPilot

[← Zurück zu PLC#](../../README.de.md) · [English](MotionPilot.md)
<!-- summary: Siemens-Technologieobjekte über OPC UA in Betrieb nehmen und analysieren: Status, Online-Konfiguration, drei Scopes mit berechneten Werten und Steuertafel über den Achs-FB. -->
<!-- edition: Ultimate | Status, Konfiguration und Live-Werte der Achsen, Scopes und XY-Diagramm, Lasterkennung, Steuertafel mit Tippen, Positionieren und Sequenz -->

Inbetriebnahme und Analyse von Siemens-Technologieobjekten (Positionier-, Gleichlauf- und Drehzahlachsen) in der Companion. MotionPilot liest das ganze TO über OPC UA und zeigt Status, Konfiguration und Live-Werte. Bis zu drei Scopes zeichnen beliebige Werte des TOs und berechnete Werte wie die Lastmasse einer Vertikalachse auf. Die Steuertafel bewegt die Achse über einen kleinen Achs-FB in deinem Projekt.

## Voraussetzungen

- Siemens S7-1500 mit OPC-UA-Server und eine gespeicherte OPC-UA-Verbindung (Companion → *SPS-Verbindungen*). Der TO-DB muss aus HMI/OPC UA erreichbar sein (Standard).
- Für die Steuertafel: der Achs-FB `FB_PlcSharp_MotionPilot` im Projekt, je Achse eine Instanz, zyklisch aufgerufen (z. B. im OB1 oder im MC-Servo-nahen OB).

## So geht's

1. **TOs suchen:** In der Companion unter *Inbetriebnahme* → *MotionPilot* die OPC-UA-Verbindung wählen und *TOs suchen* (oder im Menü *Projekt* → *MotionPilot: TOs suchen*). Die gefundenen TOs stehen mit ihrer Art (Positionier-, Gleichlauf-, Drehzahlachse) im MotionPilot-Tab und im Projektbaum als eigener Zweig **MotionPilot**, unabhängig vom TIA-Projekt und ohne TIA Portal. Die Verbindungen sind dort zunächst zugeklappt.
2. **TO öffnen:** Doppelklick auf ein TO im Projektbaum oder Klick in der Liste des MotionPilot-Tabs öffnet das TO in einem **eigenen Tab**. Tabs lassen sich nebeneinanderlegen oder abdocken, um mehrere Achsen gleichzeitig zu beobachten. Findet die Suche ein TO nicht, den DB-Namen (z. B. `TO_Achse_X`) von Hand eingeben und *Öffnen*.
3. **Online:** Ein neu geöffneter Tab geht gleich online: Er liest das TO einmal ganz (alle Werte) und danach zyklisch die angezeigten Werte. Der Online-Schalter trennt bzw. verbindet wieder, *Neu lesen* (Pfeile) aktualisiert die Konfiguration. Ein Tab im Hintergrund pausiert und deaktiviert die Steuertafel; nach dem Neustart kommen die Tabs offline wieder.
4. **Drive:** Die Tabs oben: *Drive*, *Scope*, *Konfiguration*, *Alle Werte*. *Drive* zeigt oben die Steuertafel und darunter Kacheln für Position, Geschwindigkeit, Beschleunigung, Schleppabstand (Balken gegen Warn- und Fehlergrenze), Restweg, Drehzahl, Moment und Override; Status-, Fehler- und Warnbits als Leuchten; Antriebs- und Geberwerte (Temperaturen, Ströme, Auslastung …) werden am Namen erkannt.
5. **Berechnete Werte:** Motordrehzahl, Lastkraft, Lastmoment, **Masse in kg und g**, mechanische Leistung, effektives Kv sowie Auslastung von Geschwindigkeit und Schleppabstand. Die Formel steht im Tooltip. Quelle von Moment/Kraft wählen und ob sie last- oder motorseitig ist (motorseitig wird mit Übersetzung, Steigung und Wirkungsgrad des TOs umgerechnet).
6. **Lasterkennung:** *Lasterkennung* sammelt die Kraft je Richtung, solange die Achse mit konstanter Geschwindigkeit fährt, z. B. mit der *Sequenz*. Ergebnis: Gewichtskraft, Reibung und Masse einer Vertikalachse.
7. **Konfiguration:** Seiten und Grafiken des TO-Konfigurators mit den Werten der CPU, nur lesend.
8. **Scopes:** 1, 2 oder 3 Scopes übereinander (Vorgabe 3). Werte aus der Liste links (Bewegung, berechnet, Antrieb, Statusbits und alle übrigen Werte des TOs) mit der Maus in einen Scope ziehen oder per Rechtsklick *In Scope 1/2/3*. Unter jedem Diagramm steht eine Tabelle: Häkchen blendet die Kurve aus und ein, daneben Aktualwert, ein Pfeil für die Richtung der letzten Änderung und der Vorwert; *×* entfernt den Wert. Zeilen lassen sich in einen anderen Scope ziehen (verschieben, mit Strg kopieren). Das Aufleuchten bei Änderungen schaltet der Knopf mit den Funken in der Werkzeugzeile ab, z. B. bei unruhigen Positionen. Fenster 2–300 s, Abtastzeit 20–1000 ms, Pause und Leeren. Die Auswahl wird je Verbindung und TO gespeichert.
   - **X-Achse:** Über der Tabelle wählt der Knopf *X: Zeit* statt der fortlaufenden Zeit einen Wert als X-Achse (oder einen Wert auf den Knopf ziehen, oder Rechtsklick auf eine Zeile *Als X-Achse*). Der Scope wird dann ein XY-Diagramm, z. B. Schleppabstand über der Istposition: schwergängige Stellen und Schwingen beim Beschleunigen werden sichtbar. Der neueste Punkt ist als Kreis markiert; *Zeit als X-Achse* schaltet zurück.
9. **Alle Werte:** Alle Werte des TOs mit Einheit und Bedeutung, filterbar. Zeilen markieren und *In Scope 1/2/3*.
10. **Achs-FB:** Im Tab *Drive* speichert in der Instanzzeile der Steuertafel *Quelle speichern* den FB als SCL-Quelle; *In TIA importieren* legt ihn im offenen TIA-Projekt an und übersetzt ihn. Je Achse eine Instanz anlegen und mit dem TO an `io_axis` aufrufen. Gibt dein Programm die Achse mit eigenem MC_Power frei, schalte dessen `Enable` über `cmd.active` der Instanz ab: Die Steuertafel gibt erst 1 s nach *Freigabe* frei.
11. **Aktivieren:** Instanz-DB eingeben, Sicherheitshinweis bestätigen und *Aktivieren*. PLC# schreibt alle 250 ms ein Lebenszeichen; bleibt es länger als 1 s aus (offline, Verbindung weg, Companion geschlossen), hält der FB die Achse an. Die Betriebsarten lassen sich schon vorher umschalten, um die Bedienelemente anzusehen.
12. **Bedienen:** *Freigabe* (MC_Power), *Quittieren* (MC_Reset) und der rote **STOPP** (MC_Halt, auch `Esc`) sind immer da. Betriebsarten: Tippen mit federndem Schieberegler oder − / + halten, endlos + / −, Schritt ±1 (1 mm bzw. 1°, Schrittweite einstellbar), absolut und relativ nur solange der grüne Play-Knopf gehalten wird (absolut mit einer Tabelle von Zielpositionen, *+* legt eine Zeile an; relativ mit *Invertieren* für die Gegenrichtung), *Sequenz*: 2 bis 16 benannte Positionen mit eigener Geschwindigkeit, Beschleunigung, Verzögerung und Wartezeit nacheinander und endlos bis STOPP, mit gemessener Fahrzeit je Position und hervorgehobener laufender Zeile (nach einer neuen Version von PLC# den Achs-FB neu importieren), Referenzieren bzw. Istposition setzen. Das Positionssymbol übernimmt die Istposition. Zahlen haben immer einen Dezimalpunkt, ein getipptes Komma wird ersetzt. Der Balken unter *Bewegung* läuft, solange die Achse fährt: nach rechts bei positiver, nach links bei negativer Richtung, schneller bei höherer Geschwindigkeit.
13. **Dynamik:** Geschwindigkeit, Beschleunigung, Verzögerung und Ruck als Textfeld und Schieberegler (bis zu den Grenzen des TOs); daneben steht die Hoch-/Rücklaufzeit bzw. Verrundungszeit, auch dort kann eingegeben werden. *Default* übernimmt die Dynamikvorgaben des TOs, ein Doppelklick auf einen Regler nur die eine.

## Hinweise

- Lesen schreibt nie. Die Steuertafel schreibt nur in den Instanz-DB des Achs-FBs; Aktivieren, Freigabe, Parameter, Aufträge, Stopp und Quittieren stehen im Schreibprotokoll (nicht das Lebenszeichen und die Zwischenwerte beim Tippen).
- Du bist für alle Bewegungen verantwortlich. Zuerst an einer freien Achse testen; dein Programm darf die Achse nicht gleichzeitig ansteuern.
- Rechtsklick im Zweig *MotionPilot*: *TOs suchen* je Verbindung, *TOs neu suchen*, Verbindung entfernen, *Name kopieren* und den Zweig ausblenden (Menü *Projekt* → *MotionPilot im Projektbaum* blendet ihn wieder ein).
- In der Testversion läuft die Online-Ansicht je 60 s, die Steuertafel ist gesperrt.

---

> Edition: Ultimate · Umgebung: Siemens TIA Portal (Companion)
