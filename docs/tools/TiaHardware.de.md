<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# TIA Hardware

[← Zurück zu PLC#](../../README.de.md) · [English](TiaHardware.md)
<!-- summary: Alle Geräte und Module eines TIA-Projekts als Tabelle und Topologie. Instant-PROFINET-Scan auch für große Netze – mit LED-Blinken, Ändern von PROFINET-Name und IP-Adresse und direktem Import ins TIA Portal. -->
<!-- edition: Free | Geräte als Tabelle und Topologie, PROFINET-Scan und Abgleich, Blinken, Name und IP zuweisen – auch ohne Lizenz -->
<!-- edition: Pro | Gescannte Geräte in TIA anlegen und Adressen übernehmen -->
<!-- remote: Geräte als Liste oder Netzgrafik mit Erreichbarkeit, Ports und Baugruppen; Blinken zeigt das Gerät im Schaltschrank. -->

Alle Geräte und Baugruppen des verbundenen TIA-Projekts als kompakte Tabelle und Topologie – PROFINET-Name, IP-Adresse, E/A-Adressen, Artikelnummer, Firmware und mehr. PROFINET wird sofort gescannt und optional mit dem gewählten Projekt verglichen. Ins Projekt geschrieben wird nur, was du ausdrücklich übernimmst; der direkte Import ins TIA-Projekt ist möglich.

## Voraussetzungen

- Im **TIA Portal Explorer** ist eine TIA-Instanz oder Projektdatei verbunden (TIA Portal V17 bis V20 mit Openness).
- Für den PROFINET-Scan ist die gewählte Netzwerkschnittstelle mit dem Anlagennetz verbunden.

## So geht's

1. **Öffnen:** in der Companion unter *TIA → TIA Hardware*. Die Hardware wird nach dem Verbinden automatisch gelesen; *Laden* liest sie erneut.
2. **Filtern:** Das Suchfeld durchsucht Gerät, Name, IP, PROFINET-Name, Artikelnummer, Subnetz und Kommentar; *Nur Netzwerk* zeigt Zeilen mit IP. Spaltenköpfe sortieren und filtern; Rechtsklick auf einen Spaltenkopf blendet Spalten aus und ein.
3. **Prüfen:** Ein gelbes Symbol markiert doppelte IP-Adressen und PROFINET-Namen.
4. **Topologie:** Mit *Topologie* (Standard) stehen die Ports als nummerierte Kreise oben rechts an jeder Karte, die Leitungen laufen von Port zu Port (Projekt: Verschaltung aus TIA, Scan: Nachbarn aus den Geräten). Linie überfahren zeigt beide Enden, Klick hebt sie hervor. Ohne *Topologie* ist jedes Subnetz ein Bus. Die Tabellen zeigen je belegtem Port eine Spalte (*X1 P1* …) mit dem angeschlossenen Gerät. Karten- und Zeilenauswahl folgen einander; *Seitenansicht* ändert die Anordnung, `Strg`+Mausrad zoomt.
5. **Online:** pingt alle IP-Adressen alle 3 s an – grün erreichbar, rot nicht, gelb doppelt (PC im Anlagennetz, ICMP erlaubt).
6. **Kontextmenü:** LED blinken (Gerät im Scan gefunden), Name oder IP kopieren, Webserver öffnen.
7. **Adressen bearbeiten:** Doppelklick in *Eingänge* oder *Ausgänge* (oder `F2`) und das Startbyte eingeben. Der Hinweis zeigt, ob der Bereich frei ist, und das nächste freie Byte. *Übernehmen* schreibt alle vorgemerkten Änderungen in TIA.
8. **PROFINET-Scan:** findet die Geräte im Netz und liest ihre Baugruppen (Steckplatz, Artikelnummer, Zustand gegenüber dem Projekt). Er läuft in Etappen: zuerst erscheinen die Geräte, dann die Verbindungen der Ports, zuletzt Artikelnummern und Firmware der Baugruppen. Die Statuszeile zeigt den Fortschritt und am Ende die Dauer jeder Etappe. *ohne GSD* markiert Geräte, deren Beschreibung in TIA nicht installiert ist.
9. **In TIA anlegen** (Pro): im Projekt fehlende Geräte wählen und *In TIA anlegen* klicken; eine Vorschau zeigt, was angelegt wird.
10. **Weitergeben:** *CSV* exportiert die gefilterten Zeilen, `Strg+C` kopiert die Auswahl.

## Hinweise

- Gezeigt werden Geräte, Baugruppen mit Artikelnummer und Netzwerkschnittstellen bis zur vierten Ebene; Racks und interne Elemente entfallen, Ports erscheinen nur in der Topologie und den Port-Spalten.
- Im Scan werden von TIA konvertierte Namen (z. B. `plcxb1d0ed`) lesbar gezeigt (`plc_1`); *Name im Gerät* zeigt den Namen, wie er im Gerät steht.
- Bei großen Projekten dauert das erste Lesen einige Sekunden (Openness).
- Adressen sind nur bei Baugruppen mit genau einem Bereich je Richtung bearbeitbar. Die Belegung wird je IO-System geprüft; TIA prüft beim Übernehmen noch einmal.
- Baugruppen im Scan brauchen eine IP-Adresse am Gerät (PROFINET-RPC). Ein- und Ausgangsadressen kommen dort aus dem Projekt.

---

> Edition: alle (kostenlos, auch ohne Lizenz; gescannte Geräte in TIA anlegen und Adressen übernehmen: Pro) · Umgebung: Siemens TIA Portal
