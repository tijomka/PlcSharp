<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# PLC# Remote-Control

[← Zurück zu PLC#](../../README.de.md) · [English](RemoteControl.md)
<!-- summary: Bedient die PLC# Companion vom Android-Smartphone: Werte, Dashboards, Scope, Code und Achsen direkt an der Maschine. -->

Mit der App **PLC# Remote** bedienst du die PLC# Companion vom Smartphone aus. An der Maschine sieht man Werte, Dashboards, Kurven und Code, ohne zum Laptop zu laufen. Die App spricht nur mit der Companion, nie direkt mit der Steuerung: Verbindungen, Projekte und Lizenz bleiben auf dem PC.

## So geht's

Die Seite ist in der Companion und in Visual Studio/XAE dieselbe. Der Dienst für das Smartphone läuft in der Companion; aus Visual Studio lässt sie sich mit einem Klick starten.

1. **Einschalten:** Seite *PLC# Remote-Control* öffnen und den Schalter links oben einschalten. Ausgeschaltet läuft nichts im Hintergrund.
2. **Smartphone koppeln:** *Smartphone koppeln* anklicken und in der App den QR-Code scannen oder Adresse und Code eintippen. Der Code gilt einmal und fünf Minuten lang.
3. **Verbinden:** Das gekoppelte Smartphone verbindet sich künftig von selbst, über WLAN oder Bluetooth. Es ist immer nur ein Smartphone verbunden.
4. **Trennen:** Der Eintrag in der Statusleiste zeigt das verbundene Smartphone, ein Klick darauf trennt es sofort.

## Verbindung

| Weg | Voraussetzung |
|---|---|
| WLAN | Smartphone und PC im selben Netz, Port 52490 in der Windows-Firewall für PLC# Companion erlaubt |
| Bluetooth | Smartphone in den Windows-Einstellungen mit dem PC gekoppelt; das WLAN des Smartphones bleibt frei |

Die Verbindung ist immer verschlüsselt. Ein entferntes Smartphone kommt ohne neue Kopplung nicht mehr hinein.

## Freigaben

- **Schreiben vom Smartphone erlauben:** Werte in WatchTables und Dashboards setzen, jeweils mit Bestätigung „alt → neu“. Jeder Zugriff steht mit dem Namen des Smartphones im Schreibprotokoll.
- **Je Tool:** In der Liste darunter lässt sich jedes Tool einzeln aus der App nehmen (*In der App*) oder auf reine Ansicht stellen (*Schreiben*).
- **Achsen vom Smartphone bewegen:** Steuertafel des MotionPilot in der App. Zuerst die zweite Taste halten (Leiser-Taste oder Feld am gegenüberliegenden Rand, wählbar auf der Seite *Verbindung* der App), **dann** den Bewegungsknopf; wer eine der beiden loslässt, hält die Achse an. *Tippen* geht mit einem Regler: Mitte = Stillstand, je weiter gezogen, desto schneller, Loslassen hält an. *Stopp* liegt groß auf der Seite Achsen und im Menü; wer die Seite verlässt, gibt die Steuertafel ab. Die Geschwindigkeit ist begrenzt (*Höchste Geschwindigkeit vom Smartphone*, Vorgabe 10 % der Höchstgeschwindigkeit der Achse). Endlos ist vom Smartphone gesperrt. Die Freigabe ist zuerst aus; einmal eingeschaltet, bleibt sie es auch nach einem Neustart der Companion.

## In der App

- **Leiste unten:** Links die Werkzeuge des offenen Tools, in der Mitte Suche, Filter oder Nachricht, rechts das Menü. Knopf gedrückt halten zeigt seinen Namen; ist wenig Platz, öffnet die Lupe das Eingabefeld.
- **Warnung vor dem Schreiben:** Darf ein Tool schreiben, bestätigst du bei jedem Öffnen eine Warnung. Schreiben lässt sich hier in der Companion jederzeit abschalten.
- **Schwebendes Dashboard:** *Schweben* im Dashboard legt es als verschiebbares Widget über die anderen Seiten der App; verkleinert ist es eine runde Blase.
- **Projekte:** Zuletzt benutzte Projektmappen von TwinCAT und TIA Portal vom Smartphone aus öffnen und mit laufenden TIA-Instanzen verbinden. Die Freigabe in TIA Portal bestätigst du am PC.
- **QuickSearch und Code:** Im ganzen Projekt suchen, ein Treffer öffnet den Baustein an der Zeile, auf Wunsch mit Online-Werten direkt hinter den Variablen. Die Zeilen stehen wie im Editor, *Zeilenumbruch* in der Leiste bricht lange Zeilen um. Enthält der Baustein Schrittketten, zeigt *Schrittkette* den aktiven Schritt und die Zeiten.
- **Performance-Analysis:** Engpass, Takte und Schritte einer Messung ansehen, starten und zurücksetzen. Gemessen wird am PC, auch wenn das Smartphone außer Reichweite ist.
- **TCP/IP-Chat:** Mit Scannern, Druckern und anderen Geräten sprechen, die der PC erreicht, mit Steuerzeichen und HEX.
- **Messenger:** Meldungen aus der Steuerung, auch bei gesperrtem Smartphone. Meldungen und Ordner anlegen, bearbeiten, duplizieren und löschen.
- **TIA Hardware:** Geräte des TIA-Projekts oder eines PROFINET-Scans als Liste oder Netzgrafik, mit Erreichbarkeit, Ports und Baugruppen. *Blinken* zeigt dir das Gerät im Schaltschrank.
- **EtherCAT-Diagnose:** Topologie mit Zuständen, Links und CRC-Zählern je Port; *Auffällig* zeigt nur, was nicht in Ordnung ist. *Blinken* geht im Konfig-Modus und braucht die Schreibfreigabe.
- **Diagnose-Leser:** Diagnosepuffer und Meldungen der Steuerung mit Suche und Langtext, Neues seit dem letzten Lesen ist markiert. *Ins Protokoll* übernimmt Einträge in die offene Maschinenakte. Kennwort und Zertifikat müssen am PC schon gespeichert sein.
- **Scope:** *Neu* öffnet am PC ein MiniScope, die Variablen wählst du am Smartphone.
- **IBN-Protokoll:** Prüfpunkte an der Anlage mit *OK*, *Nicht OK* oder *Entfällt* bestätigen, Bemerkungen und Notizen schreiben. Beide Seiten sind immer gleich. Außer Reichweite sammelt das Smartphone die Eingaben und reicht sie mit der Zeit der Prüfung nach.
- **Fingerabdruck, Gesicht oder PIN:** Auf der Seite *Verbindung* unter *Sicherheit* für das Öffnen der App und vor dem Schreiben einschaltbar.
- **Sprache und Darstellung:** Ebenfalls auf der Seite *Verbindung*: Deutsch oder Englisch, hell oder dunkel.

> Das Smartphone ist keine Sicherheitsfunktion und ersetzt weder Not-Halt noch Zustimmtaster. Vor jeder Bewegung: Sicht auf die Achse, niemand im Gefahrenbereich, Not-Halt erreichbar.

> Vorgesehen für Entwicklung, Inbetriebnahme und Diagnose durch Fachkräfte, nicht für den dauerhaften Einsatz in der Produktion.

> Edition: Basic, der Umfang richtet sich nach den Tools der eigenen Edition · Umgebung: Beckhoff TwinCAT, Siemens TIA
