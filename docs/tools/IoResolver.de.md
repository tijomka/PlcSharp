<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# IO-Resolver

[← Zurück zu PLC#](../../README.de.md) · [English](IoResolver.md)
<!-- summary: Zeigt, an welcher Klemme und welchem Kanal jede AT-Variable hängt – auch über Byte-Arrays – und findet doppelte und fehlende Verknüpfungen. Variablen einfach verknüpfen, auch per Byte-Adresse. -->

Zeigt, an welcher Klemme und welchem Kanal jede Variable mit AT-Adresse hängt – auch wenn Klemmen bitweise auf ein Byte-Array verknüpft sind (`aIn AT %IB0 : ARRAY[…] OF BYTE`, Variablen auf `AT %IX135.4`, Adressen wie im EPLAN). Klemmen lassen sich per einfacher Byte-Zuweisung verknüpfen, einzelne Kanäle ebenso.

## So geht's

1. **Projekt:** In der Companion folgt das Tool dem gewählten TwinCAT-Projekt, in Visual Studio der geöffneten Projektmappe. Sonst *Durchsuchen* und eine `.tsproj`, `.sln` oder `.plcproj` wählen.
2. **Einlesen:** Liest die Verknüpfungen aus der `.tsproj` und die Deklarationen aller GVLs und POUs. Das Projekt wird nicht verändert.
3. **Tabelle:** Variable · Adresse · Klemme · Kanal · Kommentar · *Verknüpft mit* (z. B. `.aIn[135].4`). Der Tooltip der Klemme zeigt den ganzen Gerätepfad.
4. **Filtern:** Suche nach Variable, Adresse, Klemme, Kanal oder Kommentar (mehrere Begriffe, z. B. `EL1008 s05`); Chips für *Alle*, *Eingänge*, *Ausgänge*. Klick auf eine Kennzahl (verknüpft, nicht verknüpft, doppelt, frei) zeigt nur diese Kategorie.
5. **Gruppieren:** *Byte* je Byte im Prozessabbild, *Klemme* je Klemme.
6. **Springen:** Doppelklick oder Enter öffnet die Deklaration der Variable.
7. **Export:** *CSV* speichert die gefilterte Tabelle (Semikolon, für Excel).

## Online

Der Knopf *Online* zeigt Aktualwerte aus der laufenden Steuerung (nur lesend), in allen drei Ansichten. Der Tooltip nennt Zustand und Ziel.

Geänderte Werte leuchten kurz auf, ein Pfeil zeigt gestiegen oder gefallen. *MicroScope* daneben zeichnet den Verlauf der letzten Sekunden; der Knopf mit dem Kurvensymbol blendet die Spalte aus, die Zahl stellt die Länge ein.

- **Tabelle:** Aktualwert je Variable, mit Gruppierung nach Byte auch der Bytewert.
- **Verknüpfen:** Jede Klemme zeigt ihre Kanäle als kleine Leuchten (Gold = TRUE, Grau = FALSE, nur umrandet = nicht verknüpft oder nicht lesbar), Analogklemmen ihre Zahlen, aufgeklappte Kanäle ihren Wert. Gelesen wird die verknüpfte SPS-Variable, auch wenn es zum Kanal noch keine eigene Variable gibt.

## Verknüpfen

Umschalter *Verknüpfen* zeigt den IO-Baum mit Spalten (Name, Typ, Kanäle, Byte, Versatz, geplante Adresse, aktuelle Verknüpfung).

- **Byte-Verknüpfung** (wie bei Siemens): Jede Klemme bekommt ein Byte und bei 2-/4-Kanal-Klemmen einen Versatz (z. B. Byte 11, Versatz 4). Ihre Kanäle landen auf dem Byte-Array (`i_status_byte[11].4` = `%IX11.4`), die Variablen werden wie gewohnt mit `AT %IX11.4` deklariert. *GVL anlegen* erzeugt die Byte-Arrays (GVL `PlcSharp`); *Vorschläge* füllt Bytes aus den Klemmennamen (`BZI11_4` → Byte 11, Versatz 4).
- **Einzeln / Mehrfach:** Kanäle und Variablen wählen, dann *Verknüpfen* (`Strg+L`) – oder Variablen auf einen Kanal ziehen; weitere Variablen füllen die folgenden Kanäle. `Strg+Z`/`Strg+Y` machen rückgängig bzw. wiederholen, *Verwerfen* setzt zurück.
- **Umbenennen:** Koppler und Klemmen direkt im Baum.
- **Sicherheitsklemmen** (TwinSAFE, gekennzeichnet mit *FS*) sind hier nicht verknüpfbar.
- **Übernehmen** prüft auf Überschneidungen, fehlende Byte-Arrays und ungültige Namen, fragt nach und schreibt in das geöffnete TwinCAT-Projekt (Visual Studio bzw. XAE Shell). Die Companion plant nur.

## Befunde

- **Gelbes Dreieck – nicht verknüpft:** Die Variable hat eine absolute Adresse, an der im IO-Baum kein Kanal hängt.
- **Rotes Symbol – doppelte Adresse:** Mehrere Variablen liegen auf derselben Adresse (oft eine Reserve-Variable auf einem belegten Bit).
- **Graues Symbol – freier Kanal:** Der Kanal ist mit dem Byte-Array verknüpft, aber keine Variable nutzt diese Adresse.

## Gut zu wissen

- Variablen in Funktionsbausteinen (`AT %I*` in einem FB) erscheinen mit dem Namen aus TwinCAT, ohne Datentyp und Kommentar.
- Verknüpfungen ohne Größenangabe (z. B. Bit 0 einer Klemme) werden bis zur nächsten Verknüpfung im selben Byte gerechnet.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
