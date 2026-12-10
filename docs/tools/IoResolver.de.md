<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# IO-Resolver

[← Zurück zu PLC#](../../README.de.md) · [English](IoResolver.md)
<!-- summary: Zeigt, an welcher Klemme und welchem Kanal jede AT-Variable hängt – auch über Byte-Arrays – und findet doppelte und fehlende Verknüpfungen. -->

Zeigt zu jeder Variable mit AT-Adresse, an welcher Klemme und welchem Kanal sie hängt – auch dann, wenn die Klemmen nicht einzeln, sondern bitweise auf ein Byte-Array verknüpft sind (`aIn AT %IB0 : ARRAY[…] OF BYTE`, Variablen absolut `AT %IX135.4`, Adressen wie im EPLAN). TwinCAT zeigt diese Zuordnung sonst nirgends als Spalte.

## So geht's

1. **Projekt:** In der Companion folgt das Tool dem gewählten TwinCAT-Projekt, in Visual Studio der geöffneten Projektmappe. Sonst *Durchsuchen* und eine `.tsproj`, `.sln` oder `.plcproj` wählen.
2. **Einlesen:** Liest die Verknüpfungen aus der `.tsproj` und die Deklarationen aller GVLs und POUs. Das Projekt wird nicht verändert.
3. **Tabelle:** Variable · Adresse · Klemme · Kanal · Kommentar · *Verknüpft mit* (z. B. `.aIn[135].4`). Der Tooltip der Klemme zeigt den ganzen Gerätepfad.
4. **Filtern:** Suchfeld für Variable, Adresse, Klemme, Kanal oder Kommentar (mehrere Begriffe mit Leerzeichen, z. B. `EL1008 s05`); die Chips zeigen *Alle*, *Eingänge* oder *Ausgänge*. Ein Klick auf eine Kennzahl (verknüpft, nicht verknüpft, doppelt, freie Kanäle) zeigt nur diese Kategorie, ein zweiter Klick wieder alle.
5. **Gruppieren (optional):** *Byte* fasst die Zeilen je Byte im Prozessabbild zusammen (%IB135 mit den beteiligten Klemmen), *Klemme* je Klemme mit Gerätepfad. Gruppen klappen per Klick auf den Kopf oder mit ←/→ auf und zu; die Wahl bleibt gespeichert.
6. **Springen:** Doppelklick oder Enter öffnet die Deklaration der Variable.
7. **Export:** *CSV* speichert die gefilterte Tabelle (Semikolon, für Excel).

## Verknüpfen

Umschalter *Verknüpfen* zeigt den IO-Baum mit Spalten (Name, Typ, Kanäle, Byte, Versatz, geplante Adresse, aktuelle Verknüpfung).

- **Byte-Verknüpfung** (wie bei Siemens): Jede Klemme bekommt ein Byte und bei 2-/4-Kanal-Klemmen einen Versatz (z. B. zweite EL1104 auf Byte 11 mit Versatz 4). Die Kanäle landen dann auf dem Byte-Array (`i_status_byte[11].4` = `%IX11.4`), die Variablen werden wie gewohnt mit `AT %IX11.4` deklariert. Voraussetzung: je Richtung ein Byte-Array ab Byte 0, mindestens so groß wie das höchste Byte. *GVL anlegen* erzeugt bzw. vergrößert dafür die GVL `PlcSharp`; danach das PLC-Projekt übersetzen. *Vorschläge* füllt leere Byte-Felder aus dem Klemmennamen (`BZI11_4` → Byte 11, Versatz 4).
- **Einzeln / Mehrfach**: Kanäle im Baum und Variablen rechts wählen (Strg/Umschalt für mehrere), *Verknüpfen* (Strg+L) übernimmt sie der Reihe nach als geplante Verknüpfung (erst *Übernehmen* schreibt). Alternativ Variablen aus der Tabelle (Name, Datentyp, Richtung, Kommentar) auf einen Kanal ziehen: die erste bekommt den Kanal, die weiteren die folgenden Kanäle gleicher Richtung in derselben Klemme. *Verwerfen* setzt alles Geplante zurück, Strg+Z / Strg+Y machen Schritte rückgängig bzw. wiederholen sie. Die Breite der Variablentabelle lässt sich am Teiler zwischen Baum und Tabelle ziehen.
- **Umbenennen**: Namen von Kopplern und Klemmen direkt im Baum ändern.
- **Sicherheitsklemmen** (TwinSAFE, z. B. EL1904, EL6910) tragen ein gelbes Badge „FS“ (FailSafe) und sind hier aus Sicherheitsgründen nicht verknüpfbar; sie werden direkt in Visual Studio bzw. der XAE Shell bearbeitet.
- **Gerätebilder** kommen aus dem Projekt bzw. den installierten Gerätebeschreibungen (ESI). Fehlt eins, sucht der Globus-Knopf die Gerätebeschreibung online.
- **Übernehmen** prüft vorher auf Überschneidungen, fehlende oder zu kleine Byte-Arrays und ungültige Namen, fragt nach und schreibt dann in das geöffnete TwinCAT-Projekt (Visual Studio bzw. XAE Shell). In der Companion wird nur geplant.

## Befunde

- **Gelbes Dreieck – nicht verknüpft:** Die Variable hat eine absolute Adresse, an der im IO-Baum kein Kanal hängt.
- **Rotes Symbol – doppelte Adresse:** Mehrere Variablen liegen auf derselben Adresse (oft eine Reserve-Variable auf einem belegten Bit).
- **Graues Symbol – freier Kanal:** Der Kanal ist mit dem Byte-Array verknüpft, aber keine Variable nutzt diese Adresse.

## Gut zu wissen

- Variablen in Funktionsbausteinen (`AT %I*` in einem FB) erscheinen mit dem Namen aus TwinCAT, ohne Datentyp und Kommentar.
- Verknüpfungen ohne Größenangabe (z. B. Bit 0 einer Klemme) werden bis zur nächsten Verknüpfung im selben Byte gerechnet.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
