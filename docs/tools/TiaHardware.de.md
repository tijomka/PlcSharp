<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# TIA Hardware

[← Zurück zu PLC#](../../README.de.md) · [English](TiaHardware.md)

Zeigt alle Geräte und Baugruppen des verbundenen TIA-Projekts als kompakte Tabelle: PROFINET-Name, IP-Adresse, Artikelnummer, Firmware, Subnetzmaske, Subnetz, IO-System, Gerätenummer, Steckplatz und Kommentar. Die Ansicht liest nur und ändert nichts im Projekt.

## Voraussetzungen

- Im **TIA Portal Explorer** ist eine TIA-Instanz oder Projektdatei verbunden (TIA Portal V20 mit Openness).

## So geht's

1. **Öffnen:** In der Companion unter *TIA* → *TIA Hardware*.
2. **Laden:** Sobald eine Verbindung besteht, wird die Hardware einmal automatisch gelesen. *Laden* liest sie erneut, z. B. nach Änderungen in TIA.
3. **Filtern:** Das Suchfeld filtert nach Gerät, Name, IP-Adresse, PROFINET-Name, Artikelnummer, Subnetz, IO-System und Kommentar. *Nur Netzwerk* zeigt nur Zeilen mit IP-Adresse.
4. **Prüfen:** Ein gelbes Warnsymbol markiert IP-Adressen und PROFINET-Namen, die mehrere Geräte verwenden.
5. **Topologie:** Die Grafik zeigt jedes Subnetz als Bus: IO-Controller und Stationen oben, IO-Devices darunter nach Gerätenummer. Ein Klick auf eine Karte wählt die Zeile und umgekehrt. Der Layout-Knopf setzt die Grafik links neben oder über die Tabelle, `Strg`+Mausrad zoomt.
6. **Online:** *Online* pingt alle IP-Adressen alle 3 Sekunden an: grün erreichbar, rot nicht erreichbar, gelb doppelte IP. Die Zustände erscheinen nur, solange *Online* an ist. Der PC muss im Anlagennetz sein, ICMP darf nicht gesperrt sein.
7. **Weitergeben:** *CSV* exportiert die gefilterten Zeilen (öffnet direkt in Excel), `Strg+C` bzw. das Kontextmenü kopiert die markierten Zeilen.

## Hinweise

- Gezeigt werden Geräte, Baugruppen mit Artikelnummer und Netzwerkschnittstellen bis zur vierten Ebene; Racks, Ports und interne Elemente entfallen.
- Bei großen Projekten dauert das erste Lesen einige Sekunden (Openness).

---

> Edition: Ultimate · Umgebung: Siemens TIA Portal
