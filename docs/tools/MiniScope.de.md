<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# MiniScope

[← Zurück zu PLC#](../../README.de.md) · [English](MiniScope.md)
<!-- summary: Ein paar Variablen in ein kleines Fenster ziehen und live verfolgen – ohne Scope-Projekt. -->

Ein kleines Fenster, das immer im Vordergrund bleibt: Variablen hineinziehen und den Verlauf live sehen, ohne Scope-Projekt und ohne Platz im Layout zu verlieren. Jeder Aufruf des Befehls öffnet ein weiteres MiniScope.

## So geht's

1. **Öffnen:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *MiniScope*, in der Companion unter *TwinCAT* → *MiniScope*. Tastenkürzel: **Strg+Alt+Umschalt+M** (in der Companion global, auch wenn ein anderes Programm im Vordergrund ist; änderbar bzw. abschaltbar in der Hotkey-Liste von *Text Transform*, in Visual Studio unter Extras → Optionen → Tastatur). Jeder Aufruf öffnet ein neues Fenster (um einige Pixel versetzt). Das Ziel ist das TwinCAT-Projekt der aktiven Datei (Visual Studio) bzw. die erste ADS-Verbindung (Companion), sonst die lokale PLC auf Port 851.
2. **Variablen hinzufügen:** Per Drag & Drop hineinziehen - aus der Deklarationstabelle, aus einer Zeile des IO-Resolvers oder einen markierten Namen aus einem Editor. Bei einem einfachen Namen wird die Symboltabelle der Steuerung durchsucht; passen mehrere Symbole, wählt man eines aus einer kurzen Liste. Bis zu 20 Variablen; BOOL, Zahlen, TIME/LTIME (in ms) und Enumerationen (als Zahl) sind möglich.
   **In MiniScope anzeigen:** Rechtsklick auf eine Variable – im Editor-Kontextmenü von Visual Studio/XAE (Variable markieren), im Deklarationseditor, im Baustein-Editor, in den Querverweisen und in der TIA-Datenbaustein-Tabelle der Companion. Die Variable kommt in das zuletzt benutzte MiniScope, sonst öffnet sich ein neues; passen mehrere Symbole, gewinnt der Baustein, in dem man gerade arbeitet. Im TIA Portal selbst gibt es den Menüpunkt nicht.
3. **Kurve lesen:** Der rechte Rand ist *jetzt*, das Fenster zeigt standardmäßig 10 s (Feld *Zeitfenster* in der Fußzeile, 1 bis 300 s; kein Scrollen oder Zoomen). Analogwerte teilen sich eine automatisch skalierte Achse (Min/Max links oben), BOOL-Werte erscheinen als schmale Spuren am unteren Rand. Mit der Maus über der Kurve erscheint eine senkrechte Linie mit den Werten.
4. **Pause:** Der Knopf oben rechts friert Anzeige und Aufzeichnung ein: es kommen keine neuen Werte hinzu, die Zeitachse bleibt stehen und die Tabellenwerte ändern sich nicht. *Play* nimmt wieder auf und beginnt mit leerem Verlauf (es wird keine Linie über die Pausenzeit gezogen).
5. **Tabelle:** Der Pfeil unten links (mit der Anzahl) klappt die Tabelle mit Name, Wert und Typ auf; der Kommentar steht als Tooltip an der Zeile. Ein Klick auf den Farbpunkt blendet die Kurve aus bzw. ein, *Entf* oder das Kontextmenü entfernt die Variable.
6. **Siemens (nur Companion):** In der Companion hat die Fußzeile eine Verbindungsauswahl mit allen gespeicherten Steuerungsverbindungen (ADS oder OPC UA; Web API wird nicht angeboten). Mit einer OPC-UA-Verbindung liest MiniScope eine S7-1200/1500 über den OPC-UA-Server der CPU (braucht die OPC-UA-Laufzeitlizenz der CPU). Variablen kommen per Drag & Drop des Textes oder durch Eintippen des Pfads im Feld *Variable hinzufügen* (Enter) hinzu, z. B. `"DB_Main".Speed`; der Pfad wird ungeprüft übernommen und beim ersten Lesen geprüft (ein unbekannter Pfad färbt die Zeile rot mit der Meldung und lässt sich entfernen). Der Typ kommt aus dem ersten gelesenen Wert; gezeichnet werden nur BOOL und Zahlen. Die kleinste Abtastzeit ist 50 ms (kleinere Eingaben werden auf 50 angehoben). Beim Wechsel der Verbindung bleiben die Variablen erhalten. Ein nicht gespeichertes Kennwort wird einmal abgefragt; ein unbekanntes Server-Zertifikat braucht dieselbe Bestätigung wie in der Verbindungsansicht.
7. **Zeitfenster und Abtastzeit:** Das Feld *Zeitfenster* (in s, 1 bis 300, Standard 10; ungültig = roter Rand, alter Wert bleibt) und das Feld neben dem Ziel in der Fußzeile der Tabelle (Abtastzeit in ms) stellen die Aufnahme ein (Standard 50, Minimum 1). Ab 20 ms wird die Steuerung zyklisch gelesen, darunter kommen ADS-Notifications mit dem Zeitstempel der Steuerung zum Einsatz. Ein Doppelklick auf das Ziel ändert es (`AMS Net ID:Port`).

## Gut zu wissen

- Je Variable bleibt nur das Zeitfenster erhalten (Abtastzeit × Zeitfenster, höchstens 60 000 Werte; bei 1 ms sind das 60 s, der Tooltip des Feldes zeigt das wirksame Fenster); ältere Werte werden verworfen. Eine Änderung von Zeitfenster oder Abtastzeit behält die Werte im neuen Fenster.
- MiniScope liest nur, es schreibt nie in die Steuerung.
- Das Fenster hat keinen Besitzer und bleibt auch bei minimiertem Visual Studio sichtbar; es wird mit Visual Studio bzw. der Companion geschlossen.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal (OPC UA, Companion)
