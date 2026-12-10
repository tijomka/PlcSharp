<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Code-Vergleich

[← Zurück zu PLC#](../../README.de.md) · [English](CodeCompare.md)
<!-- summary: Zwei TwinCAT-Projekte Baustein für Baustein vergleichen, z. B. Stand an der Maschine gegen Büro. -->

Vergleicht zwei TwinCAT-Projekte Baustein für Baustein – z. B. Stand auf der Baustelle gegen Stand im Büro oder zwei Serienmaschinen. Verglichen wird der Code (Deklaration und Implementierung aller Methoden, Aktionen und Properties), nicht das XML: LineIds und Ids stören nicht.

## So geht's

1. **Ordner wählen:** links ist das aktuelle Projekt vorbelegt, rechts das Vergleichsprojekt.
2. **Vergleichen** klicken. Links erscheinen die Bausteine mit Status: geändert (gelb), nur links (rot), nur rechts (grün), gleich. *Nur Unterschiede* blendet gleiche aus.
3. **Baustein wählen:** rechts stehen beide Stände nebeneinander. Geänderte Zeilen sind gelb, entfernte rot, hinzugefügte grün; fehlende Zeilen bleiben grau, damit gleiche Stellen nebeneinander stehen.
4. **Navigieren:** Beide Seiten scrollen gemeinsam, die aktuelle Zeile ist auf beiden Seiten markiert. `F8` springt zur nächsten, `Umschalt+F8` zur vorigen Änderung.

## Gut zu wissen

- Bausteine werden über ihren Namen gepaart, nicht über den Ordner – umsortierte Projekte lassen sich trotzdem vergleichen.
- In einer geänderten Zeile sind die geänderten Wörter kräftiger hinterlegt: links rot (entfernt), rechts grün (hinzugefügt).
- *Leerraum ignorieren* blendet reine Einrückungs- und Leerzeichenänderungen aus.

> Edition: Pro · Umgebung: Beckhoff TwinCAT. Der Vergleich zweier TIA-Instanzen ist geplant.
