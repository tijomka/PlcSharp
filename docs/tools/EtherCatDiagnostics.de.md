<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# EtherCAT-Diagnose

[← Zurück zu PLC#](../../README.de.md) · [English](EtherCatDiagnostics.md)
<!-- summary: Zeichnet den EtherCAT-Strang mit Live-Zustand, CRC-Fehlern und sporadischen Link-Lost-Zählern je Port – das defekte Kabel oder Gerät ist in Sekunden gefunden. -->
<!-- remote: Topologie mit Zuständen, Links und CRC-Zählern je Port, dazu ein Filter für Auffälliges. -->

Zeigt den EtherCAT-Strang des TwinCAT-Projekts als Grafik (Master → Koppler → Klemmen, Abzweige, Redundanz) und als Tabelle. Online wird jeder Teilnehmer nach Zustand gefärbt und die CRC-Fehler je Port angezeigt – so ist das defekte Kabel oder Gerät schnell gefunden.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *TwinCAT* → *EtherCAT-Diagnose*, in der Companion unter *TwinCAT* → *EtherCAT-Diagnose*. Das Tool folgt der geöffneten Projektmappe bzw. dem gewählten TwinCAT-Projekt; sonst über *Durchsuchen* eine `.tsproj` oder `.sln` wählen.
2. **Topologie:** Die Grafik entsteht aus der Projektkonfiguration (`.tsproj`/`.xti`). Was an Port B weitergeht (E-Bus), steht in derselben Zeile, Abzweige (X2 OUT, Junction) beginnen eine Zeile darunter. Die Ports A bis D sitzen als kleine Kreise oben rechts auf der Karte: gefüllt = verbunden, nur umrandet = frei. Zu lange Zeilen brechen nach der Breite der Ansicht um. Mehrere EtherCAT-Master: Auswahl in der Symbolleiste.
3. **Bedienen:** Mausrad scrollt, `Strg`+Mausrad zoomt. Ein Klick auf eine Karte wählt die Zeile in der Tabelle, ein Klick in der Tabelle markiert die Karte. Ein Klick auf eine Verbindungslinie oder einen Port hebt diese Verbindung hervor, der Tooltip nennt beide Enden. Der Layout-Knopf setzt die Grafik links neben oder über die Tabelle.
4. **Online:** Die NetId des EtherCAT-Geräts ist aus dem Projekt vorbelegt. *Online* liest jede Sekunde Zustand, Linkstatus und CRC-Zähler über ADS (Port 0xFFFF). Farben: grün OP, gelb SAFEOP, rot PREOP/INIT/Fehler, grau nicht vorhanden.
5. **Kanäle:** Eine Klemme in der Tabelle aufklappen zeigt ihre Kanäle mit der verknüpften Variable. Online steht dort der Aktualwert aus der SPS; er leuchtet bei Änderung auf, ein Pfeil zeigt gestiegen oder gefallen. *MicroScope* zeichnet den Verlauf der letzten Sekunden, der Knopf mit dem Kurvensymbol blendet die Spalte aus. Nicht verknüpfte Kanäle haben keinen Wert.
6. **Fehler suchen:** CRC-Zähler zählen an dem Port, an dem ein gestörter Rahmen ankommt. Steigt ein Zähler, wird die Verbindung zu diesem Port in der Grafik rot hervorgehoben; ein fehlender Link erscheint rot gestrichelt, ebenso jede Linie zu einem Gerät, das nicht erreichbar ist.
7. **Zurücksetzen:** *Zähler zurücksetzen* fragt nach und setzt die Anzeige auf null (Bezugsstand) sowie die Lost-Frame-Zähler des Masters zurück. Die Register der Teilnehmer bleiben unverändert.
8. **Weitergeben:** *CSV* speichert die Tabelle mit Zustand und Zählern.
9. **LED blinken (Konfig-Modus):** Teilnehmer wählen, *LED blinken* einschalten und die Nachfrage bestätigen. Der Teilnehmer wechselt mit 1 Hz zwischen BOOT und INIT, seine LEDs blinken, an der Karte blinkt ein Kreis. Ausschalten fordert den Zustand von vorher wieder an. Außerhalb des Konfig-Modus wird nichts umgeschaltet.

## Gut zu wissen

- Die Adresse ist offline die TwinCAT-Vorgabe (1000 + Box-Id); online kommt sie aus der Adressliste des Masters.
- Lost-Link-Zähler und weitergeleitete RX-Fehler (Register 0x0310 bzw. 0x0308) sind per ADS nicht dokumentiert und werden noch nicht gelesen.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT
