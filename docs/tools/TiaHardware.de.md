<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# TIA Hardware

[← Zurück zu PLC#](../../README.de.md) · [English](TiaHardware.md)
<!-- summary: Alle Geräte und Module eines TIA-Projekts als Tabelle und Topologie. Instant-PROFINET-Scan auch für große Netze – mit LED-Blinken, Ändern von PROFINET-Name und IP-Adresse und direktem Import ins TIA Portal. -->
<!-- edition: Free | Geräte als Tabelle und Topologie, PROFINET-Scan und Abgleich, Blinken, Name und IP zuweisen – auch ohne Lizenz -->
<!-- edition: Pro | Gescannte Geräte in TIA anlegen und Adressen übernehmen -->

Alle Geräte und Baugruppen des verbundenen TIA-Projekts als kompakte Tabelle und Topologie – PROFINET-Name, IP-Adresse, E/A-Adressen, Artikelnummer, Firmware und mehr. PROFINET wird sofort gescannt und optional mit dem gewählten Projekt verglichen. Ins Projekt geschrieben wird nur, was du ausdrücklich übernimmst; der direkte Import ins TIA-Projekt ist möglich.

## Voraussetzungen

- Im **TIA Portal Explorer** ist eine TIA-Instanz oder Projektdatei verbunden (TIA Portal V20 mit Openness).
- Für den PROFINET-Scan ist die gewählte Netzwerkschnittstelle mit dem Anlagennetz verbunden.

## So geht's

1. **Öffnen:** in der Companion unter *TIA → TIA Hardware*. Die Hardware wird nach dem Verbinden automatisch gelesen; *Laden* liest sie erneut.
2. **Filtern:** Das Suchfeld durchsucht Gerät, Name, IP, PROFINET-Name, Artikelnummer, Subnetz und Kommentar; *Nur Netzwerk* zeigt Zeilen mit IP. Spaltenköpfe sortieren und filtern.
3. **Prüfen:** Ein gelbes Symbol markiert doppelte IP-Adressen und PROFINET-Namen.
4. **Topologie:** jedes Subnetz als Bus, IO-Controller oben, IO-Devices darunter. Karten- und Zeilenauswahl folgen einander; *Seitenansicht* ändert die Anordnung, `Strg`+Mausrad zoomt.
5. **Online:** pingt alle IP-Adressen alle 3 s an – grün erreichbar, rot nicht, gelb doppelt (PC im Anlagennetz, ICMP erlaubt).
6. **Kontextmenü:** LED blinken (Gerät im Scan gefunden), Name oder IP kopieren, Webserver öffnen.
7. **Adressen bearbeiten:** Doppelklick in *Eingänge* oder *Ausgänge* (oder `F2`) und das Startbyte eingeben. Der Hinweis zeigt, ob der Bereich frei ist, und das nächste freie Byte. *Übernehmen* schreibt alle vorgemerkten Änderungen in TIA.
8. **PROFINET-Scan:** findet die Geräte im Netz und liest ihre Baugruppen (Steckplatz, Artikelnummer, Zustand gegenüber dem Projekt). *ohne GSD* markiert Geräte, deren Beschreibung in TIA nicht installiert ist.
9. **In TIA anlegen** (Pro): im Projekt fehlende Geräte wählen und *In TIA anlegen* klicken; eine Vorschau zeigt, was angelegt wird.
10. **Weitergeben:** *CSV* exportiert die gefilterten Zeilen, `Strg+C` kopiert die Auswahl.

## Hinweise

- Gezeigt werden Geräte, Baugruppen mit Artikelnummer und Netzwerkschnittstellen bis zur vierten Ebene; Racks, Ports und interne Elemente entfallen.
- Bei großen Projekten dauert das erste Lesen einige Sekunden (Openness).
- Adressen sind nur bei Baugruppen mit genau einem Bereich je Richtung bearbeitbar. Die Belegung wird je IO-System geprüft; TIA prüft beim Übernehmen noch einmal.
- Baugruppen im Scan brauchen eine IP-Adresse am Gerät (PROFINET-RPC). Ein- und Ausgangsadressen kommen dort aus dem Projekt.

---

> Edition: alle (kostenlos, auch ohne Lizenz; gescannte Geräte in TIA anlegen und Adressen übernehmen: Pro) · Umgebung: Siemens TIA Portal
