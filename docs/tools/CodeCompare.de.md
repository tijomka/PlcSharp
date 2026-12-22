<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Code-Vergleich

[← Zurück zu PLC#](../../README.de.md) · [English](CodeCompare.md)
<!-- summary: Detaillierter Vergleich kompletter Projekte mit übersichtlicher Darstellung der Unterschiede. -->

Vergleicht zwei TwinCAT-Projekte detailliert Baustein für Baustein. Verglichen wird der Code aller Bausteine, Aktionen und Properties – geänderte, hinzugefügte und gelöschte Codezeilen werden erkannt.

## So geht's

1. **Ordner wählen:** links ist das aktuelle Projekt vorbelegt, rechts das Vergleichsprojekt.
2. **Vergleichen** klicken. Links erscheinen die Bausteine mit Status: geändert (gelb), nur links (rot), nur rechts (grün), gleich. *Nur Unterschiede* blendet gleiche aus.
3. **Baustein wählen:** rechts stehen beide Stände nebeneinander. Geänderte Zeilen sind gelb, entfernte rot, hinzugefügte grün; fehlende Zeilen bleiben grau, damit gleiche Stellen nebeneinander stehen.
4. **Navigieren:** Beide Seiten scrollen gemeinsam, die aktuelle Zeile ist auf beiden Seiten markiert. `F8` springt zur nächsten, `Umschalt+F8` zur vorigen Änderung.

## Gut zu wissen

- Bausteine werden über ihren Namen zugeordnet, nicht über den Ordner – umsortierte Projekte lassen sich trotzdem vergleichen.
- In einer geänderten Zeile sind die geänderten Wörter kräftiger hinterlegt: links rot (entfernt), rechts grün (hinzugefügt).
- *Leerraum ignorieren* blendet reine Einrückungs- und Leerzeichenänderungen aus.
- **Mit der Steuerung vergleichen:** Der CPU-Knopf neben dem rechten Ordner holt das Projektarchiv, das TwinCAT bei der Aktivierung im Boot-Ordner ablegt, über ADS (AMS Net ID leer = lokales System) und vergleicht es sofort mit dem Projekt links. Dafür muss im TwinCAT-Projekt „Backup automatically to target system“ bzw. das Zielarchiv mit Projektquellen eingeschaltet sein. Auf die Steuerung wird nichts geschrieben.

> Edition: Pro · Umgebung: Beckhoff TwinCAT. Der Vergleich zweier TIA-Instanzen ist geplant.
