<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# StepChain-Diagnose

[← Zurück zu PLC#](../../README.de.md) · [English](StepChainViewer.md)
<!-- summary: Zeigt jede Schrittkette als Baum mit Sprüngen und Bedingungen, meldet tote Schritte und zeigt online den aktiven Schritt mit Zeitmessung. -->
<!-- edition: Pro | Schrittketten als Baum, tote Schritte, aktiven Schritt online verfolgen -->
<!-- edition: Ultimate | Mehrere Bausteine gleichzeitig verfolgen und aufzeichnen -->
<!-- remote: Aktiven Schritt, Schrittzeiten und Übergangsbedingungen der Schrittketten eines Bausteins verfolgen. -->

Zeigt die Schrittketten (`CASE … OF` mit Schrittnummern) eines Bausteins als Baum – jeden Schritt mit seinen Sprüngen und deren Bedingungen – und prüft sie auf Fehler. Online verfolgt sie den aktiven Schritt und misst die Zeit je Schritt.

## So geht's (Visual Studio, XAE Shell)

1. **Öffnen:** *PLC# → Code → StepChain-Diagnose* (XAE Shell: *Extras → PLC#*).
2. **Baustein wählen:** im Editor öffnen – die Ansicht folgt dem aktiven Editor und aktualisiert sich beim Tippen.
3. **Lesen:** Kette → Schritte → Übergänge `→ 20   [bStart]`. Schrittnamen kommen aus dem Kommentar hinter dem Label, sonst aus der ersten Bedingung; der Tooltip zeigt den Code des Schritts.
4. **Springen:** Klick oder `Enter` führt an die Stelle im Editor.

## So geht's (Companion)

- Mit offenem Baustein-Editor wie in Visual Studio, auch mit ungespeicherten Änderungen.
- Ohne Editor: *Durchsuchen* öffnet eine `.TcPOU`-, `.st`- oder `.scl`-Datei (alle ST-Teile einer TcPOU, beim Speichern aktualisiert).
- Ohne Projekt: **`</>`** zeigt ein Codefeld – ST/SCL einfügen, z. B. einen aus dem TIA Portal kopierten Baustein, und die Ketten erscheinen sofort.
- **S7-GRAPH:** *Durchsuchen* öffnet auch den SimaticML-Export (`.xml`) eines GRAPH-FB. Schritte erscheinen mit Namen, Übergänge mit dem Namen der Transition; online wird `S_NO` des Instanz-DBs gelesen. GRAPH-Ketten sind nur Anzeige (kein Verschieben oder Umnummerieren).

## Schritte ordnen und neu nummerieren

- **Auswahl:** `Strg`/`Umschalt`+Klick für mehrere Schritte.
- **Verschieben:** ziehen (blaue Linie zeigt das Ziel), `Alt+↑`/`Alt+↓` oder die Pfeilknöpfe. Nummern bleiben; Kommentarzeilen über einem Label wandern mit; `ELSE` bleibt am Ende.
- **Case-Of Refresh:** nummeriert die gewählten Schritte (oder die ganze Kette) ab der kleinsten Nummer mit der üblichen Schrittweite der Kette neu, Sprünge inklusive. Ist eine neue Nummer belegt, ändert sich nichts.
- **Nummer ändern:** anklicken oder `F2`, eintippen, `Enter`. Sprünge ziehen mit.
- Nach jeder Änderung erscheint **Rückgängig**. Änderungen gehen in den Editor (Visual Studio) bzw. direkt in die Datei (Companion).
- Unterstützt: feste Nummern, relative Sprünge (`nStep := nStep + 10;`) und eine eigene Folgeschritt-Variable (`nNext := 20;` … `nStep := nNext;`).

## Online: aktiver Schritt und Zeit je Schritt

1. **Online** einschalten. PLC# liest nur.
2. **Verbindung:** Visual Studio nutzt das Zielsystem des TwinCAT-Projekts (ADS); die Companion bietet die gespeicherten Verbindungen an (ADS oder OPC UA).
3. **Instanz:** Beckhoff-Instanzen werden in der Symboltabelle gefunden (z. B. `MAIN.fbStation1`), sonst eintippen. Für Siemens den Instanz-DB eintragen, z. B. `station_1_DB`. Globale Variablen brauchen keine Instanz.
4. Der **aktive Schritt** ist grün hinterlegt; die Kettenzeile zeigt Schritt und Dauer (`▶ 20 · 3.2 s`).
5. Jeder Schritt zeigt seine **Verweildauer**; der Tooltip ergänzt kürzeste, mittlere, längste Zeit und Anzahl der Durchläufe. Der Kreispfeil setzt die Zeiten zurück.

## Mehrere Bausteine gleichzeitig (Ultimate)

1. **Bausteine** zeigt die Bausteinübersicht des Projekts unter der Liste.
2. Bausteine oder ganze Ordner anhaken (wird je Projekt gespeichert).
3. **Online** zeigt dann die Ketten aller gewählten Bausteine, je Instanz eine Gruppe.
4. Jeder **Schrittwechsel** wird aufgezeichnet (Zeit, Baustein, Instanz, von, nach, Dauer); das CSV-Symbol speichert die Aufzeichnung.
5. TIA-Bausteine werden exportiert, wenn das Projekt verbunden ist, sonst gilt der zuletzt exportierte Stand (SCL, GRAPH nur Anzeige). Höchstens 100 Schrittvariablen; Bearbeiten ist währenddessen gesperrt.

## Farben und Hinweise

- Sprünge: grün ↓ vorwärts, blau ↑ zurück, grau bleibt, rot Ziel fehlt, gelb relativ oder berechnet.
- Hinweise: Sprung auf fehlenden Schritt, Schritt ohne Sprung dorthin (grau, kursiv), relativer Sprung (nicht geprüft), doppelte Schrittnummer, fehlendes `END_CASE`.

## Regeln

- Nur CASE mit Zahlen-Schritten (`10:`, `10, 20:`, `ELSE`) gilt als Schrittkette; CASE über ENUMs wird nicht gezeigt.
- Untergeordnete CASE erscheinen unter ihrem Schritt (abschaltbar) und ändern nie die äußere Kette.
- Lange Bedingungen werden gekürzt (voller Text im Tooltip); bei `ELSE` steht die verneinte Bedingung.

> Edition: Pro · Umgebung: Beckhoff TwinCAT (ST) und Siemens TIA Portal (SCL, Companion). Online über ADS (Beckhoff) und OPC UA (Siemens, Companion).
