<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Target Inspector

[← Zurück zu PLC#](../../README.de.md) · [English](TargetInspector.md)
<!-- summary: TwinCAT-Version, Zustand, Bootprojekt und Bibliotheksstände einer Steuerung lesen – ohne Engineering-Projekt. -->

Liest ein TwinCAT-Zielsystem per ADS aus – ohne Engineering-Projekt: Gerät, TwinCAT-Version, Zustand, aktiviertes Boot-Projekt und die Bibliotheksstände jeder SPS. Auf Wunsch vergleicht er die Bibliotheken mit einem TwinCAT-Projekt und erstellt einen Bericht.

## So geht's (Companion)

1. **Ziel:** AMS Net ID eintragen (leer = lokales System) und *Auslesen*.
2. **Lesen:** Oben Gerät, Version und Zustand (Run/Config), darunter Boot-Projekt, Plattform und Komponenten. Je SPS-Port eine Tabelle mit allen Bibliotheken und Versionen.
3. **Vergleichen (optional):** Ein TwinCAT-Projekt wählen (`.sln`, `.tsproj` oder `.plcproj`). Die Spalte *Vergleich* zeigt *Gleich*, *Abweichend*, *Nur im Projekt*, *Nur auf dem Ziel* oder *Projekt: neueste (\*)*. Abweichungen und eine andere TwinCAT-Version sind mit einem gelben Dreieck markiert.
4. **Bericht:** *PDF* oder *Markdown* für den Service-Bericht.

## Hinweise

- Gelesen werden `Boot\CurrentProjectInfo.json` und `Boot\Plc\Port_xxx.json` über den ADS-Dateidienst – für entfernte Steuerungen muss eine ADS-Route bestehen (siehe *ADS Route Doctor*).
- Bibliotheken mit `*` im Projekt („immer die neueste“) lassen sich nicht exakt vergleichen und werden nur als Hinweis gezeigt.
- Lizenzen werden noch nicht ausgelesen.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
