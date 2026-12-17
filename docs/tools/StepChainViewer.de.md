<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# StepChain-Diagnose

[← Zurück zu PLC#](../../README.de.md) · [English](StepChainViewer.md)
<!-- summary: Zeigt jede Schrittkette als Baum mit Sprüngen und Bedingungen, meldet tote Schritte und zeigt online den aktiven Schritt. -->
<!-- edition: Pro | Schrittketten als Baum, tote Schritte, aktiven Schritt online verfolgen -->
<!-- edition: Ultimate | Mehrere Bausteine gleichzeitig verfolgen und aufzeichnen -->

Prüft und zeigt die Schrittketten (`CASE … OF` mit Schrittnummern) eines Bausteins als Baum: jeden Schritt mit seinen Sprüngen und den Bedingungen, unter denen gesprungen wird. So sieht man auch in großen Bausteinen schnell, wie die Kette abläuft.

## So geht's (Visual Studio, XAE Shell)

1. **Öffnen:** *PLC# → StepChain-Diagnose* (in der XAE Shell unter *Extras → PLC#*).
2. **Baustein wählen:** Einfach den Baustein im Editor öffnen – der Viewer folgt dem aktiven Editor und aktualisiert sich beim Tippen.
3. **Lesen:** Kette → Schritte → Übergänge `→ 20   [bStart]`. Schritt-Namen kommen aus dem Kommentar hinter dem Label, sonst aus der ersten Bedingung. Ruht die Maus auf einem Schritt, zeigt ein Tooltip den ganzen Code des Schritts.
4. **Springen:** Klick (oder `Enter`) auf Kette, Schritt oder Übergang springt an die Stelle im Editor.

## So geht's (Companion)

- **Wie in Visual Studio:** Ist ein Baustein-Editor offen (z. B. aus der Projektmappe), zeigt die Diagnose die Schrittketten des gewählten Abschnitts – auch ungespeicherte Änderungen. Ein Klick springt in den Editor, Verschieben und Neunummerieren landen im Editor (`Strg+Z`).
- **Ohne offenen Editor:** *Durchsuchen* wählt eine `.TcPOU`-, `.st`- oder `.scl`-Datei. Bei TcPOU werden alle ST-Teile (Methoden, Aktionen) gelesen; beim Speichern der Datei wird die Ansicht neu aufgebaut.

## Schritte ordnen und neu nummerieren

- **Mehrfachauswahl:** `Strg`/`Umschalt` + Klick markiert mehrere Schritte.
- **Verschieben:** markierte Schritte per Drag & Drop an eine andere Stelle ziehen (blaue Linie zeigt das Ziel) oder mit `Alt+↑`/`Alt+↓` bzw. den Pfeil-Knöpfen. Die Nummern bleiben dabei, Kommentarzeilen direkt über einem Label wandern mit, `ELSE` bleibt am Ende.
- **Case-Of Refresh** (Knopf mit den Zahlen): nummeriert die markierten Schritte in ihrer Reihenfolge neu – ab der kleinsten markierten Nummer, mit der üblichen Schrittweite der Kette (z. B. 10). Ist die Kette selbst markiert, wird die ganze Kette neu nummeriert. Sprünge auf diese Schritte werden mitgezogen; ist eine neue Nummer schon vergeben, passiert nichts.
- **Nummer ändern:** Auf die Schrittnummer klicken (oder `F2`), neue Nummer eintippen, `Enter`. Sprünge auf den Schritt werden mitgezogen. Eine schon vergebene Nummer ist erlaubt, der Schritt wird dann als doppelt gemeldet. `Esc` bricht ab.
- Nach jeder Änderung gibt es unten rechts **Rückgängig**. In Visual Studio landet die Änderung im Editor, in der Companion direkt in der Datei (bei TcPOU nur der betroffene ST-Teil).

## Code einfügen (ohne Verbindung)

- Der Knopf **`</>`** blendet unter der Liste ein Code-Feld ein. Dort ST/SCL-Code einfügen, z. B. einen SCL-Baustein aus TIA Portal kopiert – die Schrittketten erscheinen sofort, ganz ohne Openness-Verbindung oder offenes Projekt.
- Klick auf Schritt oder Übergang markiert die Zeile im Code-Feld; Verschieben und Neunummerieren ändern den Code im Feld. Erneuter Klick auf `</>` blendet das Feld aus und zeigt wieder den aktiven Baustein.
- Erkannte Formate: feste Nummern (gern mit Schrittweite 10), relative Sprünge wie `nStep := nStep + 10;` (Ziel wird ausgerechnet) – beim Neunummerieren wird der Abstand angepasst und eine eigene Variable für den nächsten Schritt (`nNext := 20;` … `nStep := nNext;`).

## Online: aktiver Schritt und Zeit je Schritt

1. Den Knopf **Online** (Netzwerk-Symbol) in der Werkzeugzeile einschalten. Es wird nur gelesen, nie geschrieben.
2. **Verbindung:** In Visual Studio gilt das Ziel des TwinCAT-Projekts (ADS). In der Companion werden die gespeicherten SPS-Verbindungen angeboten (ADS oder OPC UA).
3. **Instanz:** Bei Beckhoff sucht PLC# die Instanzen des Bausteins in der Symboltabelle, z. B. `MAIN` bei einem Programm oder `MAIN.fbStation1` bei einem Funktionsbaustein. Wird nichts gefunden, die Instanz als Text eintippen, z. B. `station_1` (aus `step` wird `station_1.step`). Bei Siemens den Instanz-DB eintippen, z. B. `station_1_DB` (aus `#step` wird `"station_1_DB".step`), und mit `Enter` übernehmen. Globale Variablen wie `"DB_Global".step` brauchen keine Instanz; der gelesene Pfad steht im Tooltip der Kettenzeile.
4. Der **aktive Schritt** wird pastellgrün hinterlegt, auch in untergeordneten Ketten. In der Kettenzeile stehen die aktuelle Schrittnummer und wie lange sie schon aktiv ist (`▶ 20 · 3,2 s`).
5. Jeder Schritt zeigt die laufende bzw. die zuletzt gemessene **Verweildauer**. Der Tooltip zeigt die letzte, kürzeste, mittlere und längste Dauer und die Anzahl der Durchläufe. Der Schritt, der beim Einschalten schon aktiv war, zählt erst ab dem nächsten Wechsel. Der Knopf mit dem Kreispfeil setzt die Zeiten zurück.

## Mehrere Bausteine verfolgen und aufzeichnen (Ultimate)

1. Den Knopf **Bausteine** (Baum-Symbol) in der Werkzeugzeile einschalten. Unter der Kettenliste erscheint die Bausteinübersicht des Projekts; die Trennlinie lässt sich verschieben. Projekt ist in Visual Studio das SPS-Projekt der aktiven Datei, in der Companion das aktive Projekt.
2. Links die **Checkbox** einzelner Bausteine oder ganzer Ordner setzen. Der Filter sucht nach Namen. Die Auswahl wird je Projekt gespeichert.
3. **Online** einschalten: Die Liste zeigt jetzt die Schrittketten aller gewählten Bausteine, je Instanz eine Gruppe (`FB_Station · MAIN.fbStation1`). Bei Beckhoff werden alle Instanzen aus der Symboltabelle gelesen, bei Siemens alle Instanz-DBs des FB; globale Schrittvariablen gelten für alle.
4. Jeder **Schrittwechsel** wird aufgezeichnet (Zeit, Baustein, Instanz, Variable, von, nach, Dauer des vorigen Schritts). Unten steht die Anzahl; das CSV-Symbol speichert sie, der Radierer leert sie. Nach dem Offline-Schalten bleibt die Aufzeichnung zum Speichern erhalten.
5. **Code:** Beckhoff-Bausteine liest PLC# beim Online-Schalten immer frisch aus dem Projekt. Bei TIA wird der Baustein exportiert, wenn das Projekt verbunden ist; sonst gilt der zuletzt exportierte Stand (Cache). Wählbar sind nur SCL-Bausteine.
6. Solange mehrere Bausteine angezeigt werden, ist Bearbeiten gesperrt. Offline zeigt die Liste wieder den Baustein aus dem Editor. Höchstens 100 Schrittvariablen werden gelesen.

## Farben der Sprünge

- Grün ↓ **vorwärts**, blau ↑ **zurück** (Schleife), grau **bleibt im Schritt**, rot **Ziel fehlt**, gelb **relativ oder berechnet**.

## Hinweise (gelbes Symbol)

- **Sprung auf Schritt, den es nicht gibt** – Übergang rot markiert.
- **Kein Sprung führt zu diesem Schritt** – Schritt grau und kursiv (der erste Schritt und Sprünge außerhalb der Kette, z. B. die Initialisierung, zählen mit).
- **Relativer oder berechneter Sprung** (`Step := Step + 10;`) – Ziel wird nicht geprüft; die Erreichbarkeit wird dann für die ganze Kette nicht bewertet.
- **Doppelte Schrittnummer** und **fehlendes END_CASE**.

## Regeln

- Nur CASE mit numerischen Schritten (`10:`, `10, 20:`, `ELSE`) gelten als Schrittkette. ENUM-basierte CASE werden nicht angezeigt.
- Verschachtelte CASE erscheinen als Unterknoten ihres Schritts (*Untergeordnete CASE* abwählbar, die Wahl bleibt gespeichert) und verändern die äußere Kette nie.
- Bedingungen werden gekürzt; der volle Text steht im Tooltip. Bei `ELSE` steht die verneinte Bedingung, z. B. `NOT (bA)`.

> Edition: Pro · Umgebung: Beckhoff TwinCAT (ST) und Siemens TIA Portal (SCL, Companion). Online über ADS (Beckhoff) und OPC UA (Siemens, Companion).
