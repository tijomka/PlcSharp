<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# QuickDashboard

[← Zurück zu PLC#](../../README.de.md) · [English](QuickDashboard.md)
<!-- summary: Mini-HMI: Steuerelemente per Drag & Drop auf eine Fläche legen, mit SPS-Variablen verknüpfen und online bedienen, auch als Widget auf dem Desktop und dem Android-Homescreen. -->
<!-- edition: Free | Dashboards gestalten und Widget-Mode nutzen; online 20 × 10 s am Tag -->
<!-- edition: Ultimate | Online ohne Begrenzung -->
<!-- remote: Dashboards vom PC bedienen, mit Kurven, Schaltern und Tasten – auch als Widget auf dem Homescreen, direkt bedienbar, oder schwebend über den anderen Seiten. -->

Eine kleine Bedienoberfläche für Inbetriebnahme und Test, ohne HMI-Projekt: Taster, Anzeigen, Slider und Diagramme auf eine Fläche ziehen, mit SPS-Variablen verknüpfen und online bedienen – auch als skalierbares Widget-Fenster. Ausgewählte Widgets öffnen sich auf Wunsch beim Windows-Start und verbinden sich automatisch.

## Voraussetzungen

- TwinCAT über ADS (eine gespeicherte Verbindung, in Visual Studio/XAE auch das Projekt der aktiven Datei) oder Siemens S7-1200/1500 über OPC UA.

## Schnellstart

1. **Öffnen:** *Erweiterungen → PLC# → Beobachten und Steuern → QuickDashboard* (Visual Studio/XAE) oder *Beobachten und Steuern → QuickDashboard* (Companion).
2. **Bearbeiten:** Der Stift schaltet den Bearbeitungsmodus ein. Links die Toolbox, rechts *Eigenschaften* und *Elemente*.
3. **Hinzufügen:** Element aus der Toolbox auf die Fläche ziehen oder doppelklicken.
4. **Verknüpfen:** Variable in den Eigenschaften eingeben oder aus Editor, Deklaration, WatchTable oder TIA Portal auf das Element ziehen.
5. **Online:** Der Online-Schalter zeigt Aktualwerte und beendet das Bearbeiten.

## Bearbeiten

- **Verschieben und Größe:** mit der Maus ziehen; Snaplines richten an Nachbarn und Abständen aus (Alt = frei). Acht Griffe ändern die Größe. Pfeiltasten verschieben um 1 (Umschalt: 10), im Flow-Panel ändern sie die Reihenfolge.
- **Auswahl:** Strg/Umschalt+Klick, Rahmen auf freier Fläche oder `Strg+A`. Bei mehreren Elementen zeigen die Eigenschaften gemeinsame Werte; eine Änderung gilt für alle.
- **Befehle:** `Strg+X/C/V`, Duplizieren `Strg+D`, Löschen `Entf`, Ebene `Strg+Bild auf/ab` (mit Umschalt: ganz nach oben/unten), Rückgängig/Wiederholen `Strg+Z/Y` (100 Schritte). Strg beim Ziehen dupliziert.
- **Gruppieren:** Element auf einen Canvas oder ein Flow-Panel ziehen, um es hineinzulegen, auf die freie Fläche, um es herauszunehmen.
- **Reiter Elemente:** alle Elemente nach Ebene; Klick wählt aus, Ziehen einer Zeile ändert die Ebene.
- **Eigenschaften:** Kategorien *Allgemein*, *Wert*, *Darstellung*, *Layout* und *Animation*. Margin und Padding wie in WPF (`4`, `4,2`, `1,2,3,4`), Eckenradius z. B. `12` oder `8,8,0,0`. *Bedienbar* und *Sichtbar* nehmen Ausdrücke (nur online). Ohne Auswahl: Name, Größe und Aktualisierung des Dashboards.

## Elemente

Canvas, Flow-Panel, Label, Rechteck, Kreis, Piktogramm, Button, Textfeld, Checkbox, Radiobutton, Dropdown, Slider, Zahlenfeld +/−, Schiebeschalter, Gauges, Behälter, Werteanzeige, Zustandstext (`0;Aus`, `1;Hand`, `>80;Hoch`) und Diagramme. Unter *Geräte*: **Webseite** (nur Companion) und **VNC-Ansicht** (Kamera, Scanner; nur Anzeige).

- Buttons und Kreise zeigen ein Piktogramm – die Auswahl durchsucht rund 7000 Symbole (englische Begriffe wie `pump`, `valve`).
- `{Variable}` in Label oder Rechteck wird durch den Aktualwert ersetzt.
- Diagramme führen ihre Variablen in einer Tabelle; Variablen lassen sich darauf ziehen.
- Grenzwerte (Min/Max) nehmen eine feste Zahl (*=*) oder eine SPS-Variable (*Var*).

## Online

- **Aktualisierung** je Dashboard 50–10000 ms (Standard 200), auch für Widgets.
- **Schreiben:** Ein Button setzt einen Wert, invertiert einen BOOL oder ist Taster (TRUE, solange gedrückt). Slider, Checkbox, Radiobutton und Dropdown schreiben bei Bedienung, das Textfeld mit `Enter` (Grenzwerte werden geprüft). Dropdown-Einträge haben *Text* und *Wert*.
- Bekannte Variablen sind grün, unbekannte rot hinterlegt; der Tooltip zeigt jede Variable mit Aktualwert.
- OPC-UA-Namen stehen ohne Anführungszeichen (`DB_1.bit_1`), außer bei Sonderzeichen.
- **Ohne Ultimate:** 20-mal am Tag für je 10 Sekunden.

## Farben und Animation

- **Farbregeln:** eine Zeile je Bedingung, z. B. `TRUE` grün, `>80` rot, `10..20` orange.
- **Animation:** Ausdruck, Farbe und Blinktakt (dauerhaft, 250 ms, 500 ms, 1 s). Die erste wahre Zeile gilt. Variablen ohne oder in geschweiften Klammern: `MAIN.bRun AND NOT MAIN.bJog`, `{axis_1.ActualPosition} >= 1000.0`.
- Operatoren: `= == <> != < <= > >=`, `+ - * / MOD`, `NOT AND XOR OR`, Klammern, `TRUE`/`FALSE`, Texte in Anführungszeichen.
- `⋯` öffnet den Ausdruckseditor mit Variablenauswahl, Operatoren und Online-Prüfung.

## Widget

Der Widget-Knopf öffnet das Dashboard in einem eigenen Fenster ohne Titelleiste: ein schmaler Kopf mit Pin für *Immer im Vordergrund*, Online-Schalter und X. Am Hintergrund oder Kopf verschieben, am Rand die Größe ändern – der Inhalt skaliert mit. Die rechte Maustaste bietet Online, Pin und Schließen an, auch wenn alle Knöpfe ausgeblendet sind (dann gibt es keinen Kopf).

- Je Dashboard (Gruppe *Widget*): Online-Schalter oder X ausblenden, Pin-Modus, *Autostart* mit Windows (Companion).
- `Strg+Alt+Umschalt+D` zeigt alle Dashboards am Mauszeiger und öffnet das gewählte als Widget.

## Dashboards verwalten

- Die Liste links führt Dashboards in Ordnern: `+` neu, *Duplizieren* (`Strg+D`), `F2` umbenennen, Papierkorb löscht. Ziehen sortiert oder legt in einen Ordner.
- *Exportieren* / *Importieren* als `.plcdash`. Alles wird automatisch gespeichert.

## Hinweise

- Taster lassen beim Loslassen, beim Fensterwechsel und beim Offline-Gehen los (FALSE).
- Kein Sicherheits-HMI: Not-Halt und Sicherheitsfunktionen gehören nicht hierher.
- Webseite und VNC-Ansicht verbinden sich nur, solange das Dashboard online ist. Das VNC-Kennwort wird verschlüsselt für deinen Windows-Benutzer gespeichert.

---

> Edition: Bearbeiten und Widget-Mode in jeder Edition, Online unbegrenzt mit Ultimate (sonst 20× 10 s am Tag) · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
