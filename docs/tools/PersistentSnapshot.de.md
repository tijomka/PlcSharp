<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Persistent-Snapshot

[← Zurück zu PLC#](../../README.de.md) · [English](PersistentSnapshot.md)

Liest alle persistenten Variablen einer TwinCAT-Steuerung mit ihren Aktualwerten, speichert sie als CSV-Datei und vergleicht eine solche Datei mit der Steuerung, bevor Werte zurückgeschrieben werden. Strukturen, Funktionsbaustein-Instanzen und Arrays werden bis auf ihre Elemente aufgelöst (eine Zeile je Element, z. B. `GVL.stRecipe.rSpeed`, `GVL.aOffsets[3]`).

## So geht's

1. **Öffnen:** In Visual Studio/XAE über *Erweiterungen* → *PLC#* → *Persistent-Snapshot*, in der Companion über *Inbetriebnahme* → *Persistent-Snapshot*. Das Ziel (AMS Net ID und Port) kommt aus dem TwinCAT-Projekt der aktiven Datei; in der Companion ist es die erste ADS-Verbindung, sonst die lokale PLC auf Port 851.
2. **Laden:** *Laden* liest Symboltabelle und Aktualwerte (nur lesend). Die Statuszeile zeigt, wie viele Variablen gefunden und wie viele übersprungen wurden (Zeiger, Referenzen, Interfaces, Arrays über 10.000 Elemente, nicht lesbare Werte).
3. **Filtern:** Der Filter durchsucht Symbol, Typ, Wert und Kommentar.
4. **Exportieren:** *CSV* speichert die Tabelle (Semikolon, UTF-8 mit BOM, in Excel öffnenbar). Die Datei beginnt mit Kopfzeilen (`# Target`, `# Date`, `# Project`), danach `Symbol;Type;Value;Comment`. Werte stehen als IEC-Literale (`T#1s500ms`, `TRUE`, REAL mit Dezimalpunkt), STRING ohne Hochkommas.
5. **Importieren:** *Import…* öffnet eine Snapshot-Datei, liest die aktuellen Werte der Steuerung und öffnet das Vergleichsfenster. Es wird noch nichts geschrieben.

## Vergleich

- Spalten: Häkchen, Symbol, Typ, **Ist** (Steuerung), **Soll** (Datei), Status und Ergebnis des letzten Schreibens.
- Status: *Gleich*, *Abweichend*, *Symbol fehlt* (nicht persistent oder nicht mehr in der Steuerung), *Typ geändert*, *Ungültiger Wert* (Dateiwert passt nicht zum Typ). Verglichen werden Werte, nicht Texte (`16#FF` ist gleich `255`); REAL/LREAL mit relativer Toleranz 1e-6.
- *Nur Abweichungen* ist vorgewählt, *Alle* zeigt auch gleiche Zeilen. Abweichende Zeilen sind vorausgewählt, andere Zeilen lassen sich nicht wählen.
- **Ausgewählte schreiben** fragt zuerst nach (Anzahl, Ziel, Sicherheitshinweis) und schreibt die Dateiwerte dann einmalig in die Steuerung. Danach werden die Werte neu gelesen und verglichen; das Ergebnis je Zeile bleibt sichtbar.

## Gut zu wissen

- Ohne die Bestätigung wird nichts geschrieben. Nur fortfahren, wenn die Maschine in einem sicheren Zustand ist.
- Datumstypen (DT, DATE, TOD) werden als Text verglichen und nicht geschrieben.
- Kommentare verschachtelter Elemente werden nicht gelesen; die Kommentarspalte zeigt den Kommentar des Symbols selbst.

---

> Edition: Ultimate · Umgebung: Beckhoff TwinCAT
