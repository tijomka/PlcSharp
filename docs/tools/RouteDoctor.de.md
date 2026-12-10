<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# ADS Route Doctor

[← Zurück zu PLC#](../../README.de.md) · [English](RouteDoctor.md)
<!-- summary: Findet heraus, warum eine ADS-Verbindung scheitert, und nennt die Lösung in klaren Worten. -->

Findet heraus, warum eine ADS-Verbindung zu einer TwinCAT-Steuerung nicht klappt – Schritt für Schritt, mit Lösungsvorschlag in Klartext. Der Route Doctor liest nur und ändert nichts am System.

## So geht's (Companion)

1. **Ziel angeben:** IP-Adresse oder Rechnername, optional die AMS Net ID. Ohne Adresse wird sie aus der Net ID abgeleitet (IP + `.1.1`).
2. **Prüfen:** Die Prüfschritte erscheinen nacheinander mit grünem Haken, gelbem Dreieck oder rotem Kreuz.
3. **Lösung lesen:** Oben steht das Ergebnis in einem Satz, bei jedem Schritt mit Problem ein Lösungsvorschlag.
4. **Netz durchsuchen:** Findet TwinCAT-Systeme im Netz (Name, Net ID, IP, TwinCAT- und Windows-Version). Ein Klick übernimmt das Ziel und prüft es.

## Prüfschritte

| Schritt | Was geprüft wird |
|---|---|
| Adresse | Name bzw. IP auflösbar |
| Erreichbarkeit | Ping (gesperrter Ping ist nur ein Hinweis) |
| ADS-Port | TCP 48898 offen – sonst Firewall oder TwinCAT nicht gestartet; erkennt Secure ADS (8016) |
| TwinCAT-Suche | UDP 48899: Net ID, Name und Version des Ziels |
| AMS Net ID | gültig, passend zum Ziel, nicht doppelt mit diesem Rechner |
| Route | Route auf diesem Rechner vorhanden und mit der richtigen Adresse |
| ADS-Verbindung | Systemdienst des Ziels antwortet; Fehlercodes (7, 1861 …) werden erklärt, z. B. „fehlende Gegenroute auf dem Ziel“ |

> Routen legt der Route Doctor (noch) nicht selbst an – der Lösungsvorschlag beschreibt den Weg über *Add Route* in TwinCAT.

> Edition: Basic · Umgebung: Beckhoff TwinCAT
