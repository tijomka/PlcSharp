<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# StepChain-Diagnose

[← Zurück zu PLC#](../../README.de.md) · [English](StepChainViewer.md)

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

> Edition: Pro · Umgebung: Beckhoff TwinCAT (ST) und Siemens TIA Portal (SCL, Companion). Ein Online-Modus mit aktuellem Schritt ist geplant.
