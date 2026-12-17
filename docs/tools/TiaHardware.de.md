<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# TIA Hardware

[← Zurück zu PLC#](../../README.de.md) · [English](TiaHardware.md)
<!-- summary: Alle Geräte und Module eines TIA-Projekts als Tabelle und Topologie, dazu ein PROFINET-Scan gegen das Projekt. -->
<!-- edition: Free | Geräte als Tabelle und Topologie, PROFINET-Scan und Abgleich, Blinken, Name und IP zuweisen – auch ohne Lizenz -->
<!-- edition: Pro | Gescannte Geräte in TIA anlegen und Adressen übernehmen -->

Zeigt alle Geräte und Baugruppen des verbundenen TIA-Projekts als kompakte Tabelle: PROFINET-Name, IP-Adresse, Eingänge, Ausgänge, Artikelnummer, Firmware, Subnetzmaske, Subnetz, IO-System, Gerätenummer, Steckplatz und Kommentar. Geräte mit installierter GSDML zeigen ihr Symbol. Ins Projekt geschrieben wird nur, was Sie ausdrücklich übernehmen (Startadressen, gescannte Geräte).

## Voraussetzungen

- Im **TIA Portal Explorer** ist eine TIA-Instanz oder Projektdatei verbunden (TIA Portal V20 mit Openness).

## So geht's

1. **Öffnen:** In der Companion unter *TIA* → *TIA Hardware*.
2. **Laden:** Sobald eine Verbindung besteht, wird die Hardware einmal automatisch gelesen. *Laden* liest sie erneut, z. B. nach Änderungen in TIA.
3. **Filtern:** Das Suchfeld filtert nach Gerät, Name, IP-Adresse, PROFINET-Name, Artikelnummer, Subnetz, IO-System und Kommentar. *Nur Netzwerk* zeigt nur Zeilen mit IP-Adresse. Ein Klick auf einen Spaltenkopf sortiert (auf-, absteigend, aus), der Trichter im Spaltenkopf filtert nur diese Spalte.
4. **Prüfen:** Ein gelbes Warnsymbol markiert IP-Adressen und PROFINET-Namen, die mehrere Geräte verwenden.
5. **Topologie:** Die Grafik zeigt jedes Subnetz als Bus: IO-Controller und Stationen oben, IO-Devices darunter nach Gerätenummer. Ein Klick auf eine Karte wählt die Zeile und umgekehrt. *Seitenansicht* setzt die Grafik links neben oder über die Tabelle, `Strg`+Mausrad zoomt.
6. **Online:** *Online* pingt alle IP-Adressen alle 3 Sekunden an: grün erreichbar, rot nicht erreichbar, gelb doppelte IP. Die Zustände erscheinen nur, solange *Online* an ist. Der PC muss im Anlagennetz sein, ICMP darf nicht gesperrt sein.
7. **Weitergeben:** *CSV* exportiert die gefilterten Zeilen (öffnet direkt in Excel), `Strg+C` bzw. das Kontextmenü kopiert die markierten Zeilen.
8. **Details:** Rechts neben der Tabelle (in der Seitenansicht darunter) stehen alle Angaben zur gewählten Zeile, auch der von TIA konvertierte PROFINET-Name. Der Trenner ändert die Größe.
9. **Kontextmenü:** Rechtsklick auf eine Zeile oder Karte: LED blinken an/aus (Gerät muss im PROFINET-Scan gefunden sein), Baugruppen auf-/zuklappen, Name oder IP kopieren, Webserver im Browser öffnen.
10. **Adressen bearbeiten:** Doppelklick in *Eingänge* oder *Ausgänge* (oder `F2`) und nur das Startbyte eingeben, das Ende ergibt sich aus der Länge. Der Hinweis darunter zeigt, ob der Bereich frei ist, wer ihn belegt und das nächste freie Byte. `Enter` merkt die Änderung vor (Warnfarbe), `Esc` bricht ab. *Übernehmen* pulsiert, solange etwas vorgemerkt ist, und schreibt alle Änderungen in TIA; der Pfeil daneben verwirft sie.
11. **Auf-/zuklappen:** Die beiden Pfeilknöpfe klappen alle Geräte auf bzw. zu.
12. **PROFINET-Scan:** Der Scan findet die Geräte im Netz und liest danach ihre gesteckten Baugruppen (Steckplatz, Artikelnummer, Zustand gegenüber dem Projekt); die Geräte lassen sich aufklappen. *ohne GSD* markiert Fremdgeräte, deren Gerätebeschreibung in TIA nicht installiert ist.
13. **In TIA anlegen** (Pro): Im *PROFINET-Scan* Geräte wählen, die im Projekt fehlen, und *In TIA anlegen* klicken; eine Vorschau zeigt, was angelegt wird. Scannen, Abgleichen, Blinken und Name/IP vergeben sind kostenlos.

## Hinweise

- Gezeigt werden Geräte, Baugruppen mit Artikelnummer und Netzwerkschnittstellen bis zur vierten Ebene; Racks, Ports und interne Elemente entfallen.
- Bei großen Projekten dauert das erste Lesen einige Sekunden (Openness).
- Adressen sind nur bei Baugruppen mit genau einem Bereich je Richtung bearbeitbar. Die Belegung wird je IO-System geprüft; TIA prüft beim Übernehmen noch einmal.
- Baugruppen im Scan brauchen eine IP-Adresse am Gerät (PROFINET-RPC). Ein- und Ausgangsadressen kommen dort aus dem Projekt.

---

> Edition: alle (kostenlos, auch ohne Lizenz; gescannte Geräte in TIA anlegen und Adressen übernehmen: Pro) · Umgebung: Siemens TIA Portal
