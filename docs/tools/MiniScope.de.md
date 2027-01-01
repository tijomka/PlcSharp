<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# MiniScope

[← Zurück zu PLC#](../../README.de.md) · [English](MiniScope.md)
<!-- summary: Beliebige Variablen in ein kleines Fenster im Vordergrund ziehen und live verfolgen – ohne Scope-Projekt. -->
<!-- remote: MiniScope am PC öffnen, Variablen am Smartphone wählen und die Kurven live verfolgen. -->

Ein kleines Fenster, das immer im Vordergrund bleibt: Variablen hineinziehen und den Verlauf live sehen – ohne Scope-Projekt und ohne Platz im Layout zu verlieren. Jeder Aufruf öffnet ein weiteres MiniScope.

## So geht's

1. **Öffnen:** *Erweiterungen → PLC# → Beobachten und Steuern → MiniScope* (Visual Studio/XAE), *Beobachten und Steuern → MiniScope* (Companion) oder **Strg+Alt+Umschalt+M** (in der Companion global; in der Kürzelliste änderbar). Ziel ist das TwinCAT-Projekt der aktiven Datei bzw. die erste ADS-Verbindung, sonst die lokale PLC auf Port 851.
2. **Variablen hinzufügen:** aus der Deklarationstabelle, dem IO Resolver oder markiertem Text im Editor hineinziehen. Oder Rechtsklick → **In MiniScope anzeigen** im Editor, Deklarationseditor, Baustein-Editor, in den Querverweisen oder der TIA-Datenbausteintabelle. Bis 20 Variablen: BOOL, Zahlen, TIME/LTIME (in ms) und Enumerationen.
3. **Lesen:** Der rechte Rand ist *jetzt*; das *Zeitfenster* (1–300 s, Standard 10) legt die Spanne fest. Analogwerte teilen sich eine automatisch skalierte Achse, BOOL-Werte stehen als Spuren unten. Beim Überfahren erscheinen die Werte.
4. **Pause:** stoppt den Scope, es werden keine Daten mehr gelesen, der letzte Verlauf bleibt stehen. *Play* startet mit leerem Verlauf neu.
5. **Tabelle:** Der Pfeil unten links zeigt Name, Wert und Typ. Klick auf den Farbpunkt blendet eine Kurve aus, *Entf* entfernt sie.
6. **Abtastzeit:** Standard 50 ms, mindestens 1; eintippen oder aus der Liste wählen. Ab 20 ms wird zyklisch gelesen, darunter über ADS-Notifications mit dem Zeitstempel der Steuerung. Doppelklick auf das Ziel ändert es (`AMS Net ID:Port`).

## Siemens

Im Fuß eine OPC-UA-Verbindung wählen, um eine S7-1200/1500 zu lesen (OPC-UA-Runtime-Lizenz der CPU nötig). Variablen per Drag & Drop des Textes oder durch Eingabe des Pfads hinzufügen, z. B. `"DB_Main".Speed`; unbekannte Pfade werden rot. Gezeichnet werden nur BOOL und Zahlen; Abtastzeit mindestens 50 ms.

## Gut zu wissen

- Gehalten wird nur das Zeitfenster (höchstens 60.000 Werte je Variable; bei 1 ms sind das 60 s).
- MiniScope liest nur, es schreibt nie in die Steuerung.
- Das Fenster bleibt sichtbar, wenn Visual Studio minimiert ist, und schließt mit Visual Studio bzw. der Companion.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal (OPC UA)
