<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# EtherCAT-Diagnose

[← Zurück zu PLC#](../../README.de.md) · [English](EtherCatDiagnostics.md)
<!-- summary: Zeichnet den EtherCAT-Strang mit Live-Zustand und CRC-Fehlern je Port – das defekte Kabel ist in Sekunden gefunden. -->

Zeigt den EtherCAT-Strang des TwinCAT-Projekts als Grafik (Master → Koppler → Klemmen, Abzweige an Port C/D, Redundanz) und darunter als Tabelle. Online färbt das Tool jeden Teilnehmer nach seinem Zustand und zeigt die CRC-Fehler je Port, damit das defekte Kabel bzw. der defekte Teilnehmer schnell gefunden ist.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *EtherCAT-Diagnose*, in der Companion unter *TwinCAT* → *EtherCAT-Diagnose*. Das Tool folgt der geöffneten Projektmappe bzw. dem gewählten TwinCAT-Projekt; sonst über *Durchsuchen* eine `.tsproj` oder `.sln` wählen.
2. **Topologie:** Die Grafik entsteht aus der Projektkonfiguration (`.tsproj`/`.xti`). Was an Port B weitergeht (E-Bus), steht in derselben Zeile, Abzweige (X2 OUT, Junction) beginnen eine Zeile darunter. Zu lange Zeilen brechen nach der Breite der Ansicht um. Mehrere EtherCAT-Master: Auswahl in der Werkzeugzeile.
3. **Bedienen:** Mausrad scrollt, `Strg`+Mausrad zoomt. Ein Klick auf eine Karte wählt die Zeile in der Tabelle, ein Klick in der Tabelle markiert die Karte. Der Layout-Knopf setzt die Grafik links neben oder über die Tabelle.
4. **Online (Companion):** Die NetId des EtherCAT-Geräts ist aus dem Projekt vorbelegt. *Online* liest jede Sekunde Zustand, Linkstatus und CRC-Zähler über ADS (Port 0xFFFF). Farben: grün OP, gelb SAFEOP, rot PREOP/INIT/Fehler, grau nicht vorhanden.
5. **Fehler suchen:** CRC-Zähler zählen an dem Port, an dem ein gestörter Rahmen ankommt. Steigt ein Zähler, wird die Verbindung zu diesem Port in der Grafik rot hervorgehoben; ein fehlender Link erscheint rot gestrichelt.
6. **Zurücksetzen:** *Zähler zurücksetzen* fragt nach und setzt die Anzeige auf null (Bezugsstand) sowie die Lost-Frame-Zähler des Masters zurück. Die Register der Teilnehmer bleiben unverändert.
7. **Weitergeben:** *CSV* speichert die Tabelle mit Zustand und Zählern.
8. **LED blinken (Konfig-Modus):** Teilnehmer wählen, *LED blinken* einschalten und die Nachfrage bestätigen. Der Teilnehmer wechselt mit 1 Hz zwischen BOOT und INIT, seine LEDs blinken, an der Karte blinkt ein Kreis. Ausschalten fordert den Zustand von vorher wieder an. Außerhalb des Konfig-Modus wird nichts umgeschaltet.

## Gut zu wissen

- In Visual Studio/XAE zeigt das Tool die Topologie offline; die Online-Diagnose läuft in der Companion (keine zweite ADS-Bibliothek im TwinCAT-Prozess).
- Die Adresse ist offline die TwinCAT-Vorgabe (1000 + Box-Id); online kommt sie aus der Adressliste des Masters.
- Lost-Link-Zähler und weitergeleitete RX-Fehler (Register 0x0310 bzw. 0x0308) sind per ADS nicht dokumentiert und werden noch nicht gelesen.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT
