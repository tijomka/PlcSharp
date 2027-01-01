<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Querverweise

[← Zurück zu PLC#](../../README.de.md) · [English](CrossReference.md)
<!-- summary: Sehen, wo eine Variable deklariert, gelesen, geschrieben oder aufgerufen wird – in der Companion auch ohne XAE. -->

Zeigt, wo eine Variable deklariert, gelesen, geschrieben oder aufgerufen wird – auch ohne TwinCAT XAE.

## So geht's (Companion)

1. **Variable wählen:** Im Baustein-Editor auf eine Variable klicken. Mit `Umschalt+F12` oder *Querverweise anzeigen* im Kontextmenü öffnet sich das Fenster unten unter dem Editor.
2. **Lesen:** Die Fundstellen stehen nach Abschnitt gruppiert (Baustein, Methoden, Aktionen). Jede Zeile zeigt die Zugriffsart, die Zeilennummer und die Codezeile mit dem hervorgehobenen Namen.
3. **Filtern:** *Alle*, *Lesen*, *Schreiben* oder *Aufrufe*.
4. **Springen:** Ein Klick (oder `Enter`) auf eine Fundstelle öffnet sie im Baustein-Editor.

## TIA-Bausteine

In SCL-Bausteinen zeigt ein Klick auf ein globales Objekt (`"DB_Anlage".Motor.bStart`, `"FC_Rezept"`, `%I0.0`) die Fundstellen im geöffneten Baustein sofort. Mit verbundenem TIA Portal ab V18 folgen die Fundstellen des ganzen Projekts. Ein Klick darauf öffnet SCL-Bausteine im Baustein-Editor, alles andere im TIA Portal.

## Projekt prüfen

Der Umschalter *Projekt prüfen* in der Kopfzeile listet die Variablen des ganzen Projekts, die **nie verwendet**, **nur geschrieben** oder **nur gelesen** werden – nach Baustein gruppiert, mit der Anzahl je Kategorie in den Chips. Ein Klick (oder `Enter`) springt zur Deklaration, *Aktualisieren* prüft neu, erneutes Klicken auf den Umschalter zeigt wieder die Querverweise. Merker (`AT %M`), die auf demselben Speicher wie eine andere verwendete Variable liegen (z. B. Meldebits unter einem Wortfeld), werden nicht gemeldet; ihre Anzahl steht rechts in der Filterzeile.

- Ein Aufruf einer Instanz zählt als Lesen und Schreiben; Variablen eines Bausteins zählen auch in abgeleiteten Bausteinen (`EXTENDS`).
- Ein- und Ausgänge werden nur darauf geprüft, ob der Baustein sie überhaupt verwendet. Konstanten, Parameter mit Initialwert und `AT %I`/`AT %Q` gelten nicht als 

## Zugriffsarten

- **Deklaration** – die Zeile im Deklarationsteil.
- **Schreiben** – Zuweisung `x := …`, Ausgang eines Aufrufs `fb(Q => x)`, `S=`/`R=` und Zugriffe wie `x.bBusy := TRUE`.
- **Aufruf** – `fbTimer(…)`, Methoden und Aktionen.
- **Lesen** – alles andere.

## Regeln

- Lokale Variablen einer Methode werden nur in dieser Methode gesucht. Eine gleichnamige lokale Variable verdeckt die Variable des Bausteins.
- Globale Variablen, Bausteine und Typen werden im ganzen Projekt gesucht (im Hintergrund, die Leiste oben läuft dabei). `GVL.x` zählt, `andererBaustein.x` nicht.
- Kommentare und Strings zählen nicht. Parameternamen in Aufrufen (`fb(IN := …)`) gehören zum aufgerufenen Baustein und werden nicht mitgezählt.
- Ein Klick auf `fbTimer.Q` zeigt die Verweise auf `fbTimer`.
- Ungespeicherte Änderungen im geöffneten Baustein werden berücksichtigt; andere Dateien zählen mit ihrem gespeicherten Stand.

> Edition: Pro (mit dem Baustein-Editor) · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
