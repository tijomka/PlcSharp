<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Baustein-Editor

[← Zurück zu PLC#](../../README.de.md) · [English](PouEditor.md)
<!-- summary: Schneller Editor zum Programmieren und Beobachten – in der Companion auch ohne Entwicklungsumgebung (TIA Portal, TwinCAT XAE, Visual Studio). -->
<!-- remote: Bausteine mit Online-Werten direkt hinter den Variablen lesen und Werte vorbereiten. Der Code wird am PC bearbeitet. -->

Öffnet einen Baustein direkt in der Companion – zum schnellen Lesen und Ändern auf dem Inbetriebnahme-Laptop, ohne TwinCAT XAE oder Visual Studio. In Visual Studio und TwinCAT XAE lässt sich der Editor auch als Standard-Editor für Bausteine verwenden.

## So geht's

1. **Öffnen:** Im *Projektmappen-Explorer* doppelt auf einen Baustein (POU, DUT, GVL) klicken oder *Im Editor öffnen* im Kontextmenü wählen. Auch `.st`- und `.scl`-Dateien gehen.
2. **Abschnitt wählen:** Methoden, Aktionen und Properties stehen in der Auswahl oben rechts und im Projektbaum unter dem Baustein (Doppelklick öffnet direkt den Abschnitt). Oben steht die Deklaration, unten die Implementierung – wie in TwinCAT. Aktionen zeigen oben die Variablen ihres Bausteins; Änderungen dort gelten für den Baustein.
3. **Bearbeiten:** Farbige Syntax, Zeilennummern, `Strg+Z`/`Strg+Y`, `Strg+F` (Suchleiste oben rechts mit Groß/Klein, ganzem Wort und Regex), `Strg+H` (Suchen und Ersetzen, mit „Alle Abschnitte“ im ganzen Baustein), `Alt`+Ziehen für Rechteck-Auswahl.
4. **Teilen:** Mit den Knöpfen *oben/unten* oder *nebeneinander* (oder dem Griff am oberen Rand des Editors) zeigt jeder Teil eine zweite Ansicht desselben Codes – zwei Stellen gleichzeitig sehen und bearbeiten. Lokale SCL-Variablen mit `#` sind leicht abgesetzt gefärbt.
5. **Formatieren:** Knopf oder `Strg+Umschalt+K` formatiert den Teil mit dem Fokus (Einstellungen des ST/SCL-Formatters).
6. **Speichern:** `Strg+S`. Bei TwinCAT-Dateien wird nur der Code ersetzt, das übrige XML bleibt unverändert.

## Variablen: Tooltip, Vervollständigung, Querverweise

- **Tooltip:** Maus kurz auf einer Variable ruhen lassen. Die Karte zeigt Typ, Bereich (z. B. `VAR_INPUT`), Zusätze wie `CONSTANT`, Adresse, Initialwert, Kommentar und wo sie deklariert ist – auch für globale Variablen, geerbte Variablen (`EXTENDS`) und Standardbausteine wie `TON`.
- **Vervollständigung:** `Strg+Leertaste` oder einfach lostippen; nach `.` erscheinen die Elemente (z. B. `fbTimer.` → `IN`, `PT`, `Q`, `ET`, `GVL_Main.` → globale Variablen). Im Deklarationsteil hinter `:` stehen die Datentypen. `Tab`/`Enter` übernimmt, `Esc` schließt.
- **Querverweise:** Ein Klick auf eine Variable aktualisiert das Fenster *Querverweise*; `Umschalt+F12` oder *Querverweise anzeigen* im Kontextmenü öffnet es.

## Syntaxprüfung

- Der Editor prüft den Baustein beim Öffnen und beim Tippen. Fehler sind rot, Warnungen gelb **gewellt unterstrichen**; die Maus darauf zeigt den Grund.
- Marken auf der Scrollleiste und in der MiniMap zeigen, wo im Code noch etwas steht. Die Liste unter dem Code nennt alle Stellen, auch in Methoden, Aktionen und der Deklaration; ein Klick springt hin.
- Geprüft werden Blöcke, Klammern, Semikolons, fehlende Ausdrücke und Tippfehler wie `=` statt `:=` – passend zum Hersteller: TIA verlangt `;` nach `END_IF`, TwinCAT nicht. Datentypen prüft weiterhin der Compiler.

## MiniMap

- Rechts neben dem Code steht der ganze Code verkleinert, der sichtbare Ausschnitt ist hinterlegt. Klicken, Ziehen und das Mausrad rollen den Code.
- Die Maus über der MiniMap öffnet eine **Lupe** mit dem Codeabschnitt.
- Der Knopf rechts neben *Teilen* blendet die MiniMap ein und aus.

## Online-Werte

- **Online** im Kopf verbindet mit der Steuerung (ADS) und zeigt die aktuellen Werte der sichtbaren Variablen direkt hinter ihrem Namen: BOOL als Punkt (`TRUE` grün, `FALSE` grau), andere Werte in einer runden Marke. Der Quelltext selbst bleibt unverändert, auch beim Kopieren und Speichern.
- **Wert vorbereiten:** Doppelklick auf einen Wert öffnet ein kleines Eingabefeld, `Enter` bereitet den Wert vor, `Esc` bricht ab. Bei BOOL bereitet der Doppelklick gleich den negierten Wert vor, jeder weitere Klick dreht ihn um. Das geht auch über das Kontextmenü. Vorbereitete Werte sind gelb (`10 → 20`). Geschrieben wird erst mit dem gelben **Blitz** im Kopf nach einer Rückfrage.
- Maus auf einem Wert oder Namen ruhen lassen zeigt vollen Wert, Typ und Symbolpfad.
- *Seitlich* neben *Online* zeigt die Werte in einer Spalte rechts vom Code statt am Namen.
- In CASE-Anweisungen ist der Zweig, der zum aktuellen Wert der Variable passt, leicht grün hinterlegt.
- **Ziel:** aus dem TwinCAT-Projekt (`.tsproj`: AMS Net ID und Port des PLC-Projekts); im Online-Band änderbar, z. B. `5.1.2.3.1.1:851` oder `local:851`.
- **Instanz:** Programme und GVLs brauchen nichts. Bei einem Funktionsbaustein die Instanz wählen (z. B. `MAIN.fbStation`) – der Editor listet die Instanzen, die er im Projekt findet.
- Gezeigt werden Variablen des Bausteins, globale Variablen und Programmvariablen mit vollem Pfad. Nicht gezeigt: lokale Variablen von Methoden und Funktionen, `VAR_TEMP`, Konstanten, `VAR_IN_OUT`, Zeiger, Strukturen und ganze Arrays.

## KI: Kommentare übersetzen und Baustein erklären

Im Kontextmenü stehen unten zwei KI-Hilfen mit dem Anbieter und Modell aus dem AI-Chat:

- **Kommentare übersetzen (KI) …** übersetzt alle Kommentare des Bausteins nach Englisch oder Deutsch. Nur die Kommentartexte gehen an den Anbieter. Die Vorschau zeigt je Kommentar alt und neu; neue Texte lassen sich bearbeiten oder abwählen. *Übernehmen* ersetzt nur die Kommentare, `Strg+Z` nimmt es zurück.
- **Baustein erklären (KI) …** beschreibt Zweck, Ein-/Ausgänge und Ablauf des Bausteins; *Kopieren* übernimmt die Erklärung in die Zwischenablage.

## In Visual Studio und der XAE Shell

- Derselbe Editor steht als Dokumentfenster bereit: *PLC# → Code → Im PLC#-Editor öffnen* (auch im Kontextmenü des TwinCAT-ST-Editors) öffnet den markierten bzw. aktiven Baustein.
- Als Standard: Rechtsklick auf die Datei, *Öffnen mit…*, **PLC# POU Editor** wählen und *Als Standard festlegen*. Bis dahin bleibt der TwinCAT-Editor Standard.
- Gespeichert wird über Visual Studio (`Strg+S`, *Alle speichern*, Nachfrage beim Schließen). TwinCAT bemerkt die geänderte Datei und fragt nach dem Neuladen – bestätigen, sonst behält TwinCAT seinen Stand.
- Ein Baustein kann nur in einem Editor zugleich offen sein; Visual Studio bietet an, den anderen zu schließen.

## Gut zu wissen

- Ändert ein anderes Programm (z. B. TwinCAT XAE) die Datei, lädt der Editor sie ohne eigene Änderungen automatisch neu, sonst erscheint ein Hinweis mit *Neu laden*.
- Beim Schließen mit ungespeicherten Änderungen fragt der Editor nach.

> Edition: Pro · Umgebung: Beckhoff TwinCAT (Dateizugriff). Siemens-Bausteine öffnen weiterhin über den TIA Portal Explorer (Openness).
