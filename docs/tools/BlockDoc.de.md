<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Doku erstellen

[← Zurück zu PLC#](../../README.de.md) · [English](BlockDoc.md)
<!-- summary: Lesbare Doku von Bausteinen aus dem Code erzeugen: Schnittstellentabellen, Regionen, Schrittketten und Aufrufe, als Markdown oder HTML. -->

Erstellt eine Dokumentation von Bausteinen und Datentypen direkt aus dem Code – TwinCAT-POUs, -DUTs und -GVLs sowie TIA-SCL-Quellen (FB, FC, OB, DB, UDT). Am Projekt wird nichts geändert.

## So geht's

1. **Bausteine wählen:**
   - Visual Studio/XAE: Bei geöffnetem TwinCAT-Baustein dokumentiert *PLC# → Code → Doku erstellen* ihn sofort.
   - Companion, Projektmappen-Explorer: *Doku erstellen* im Kontextmenü einer TwinCAT-Datei oder eines Ordners bzw. eines TIA-Bausteins oder -Ordners (TIA-Projekt verbunden). Ordner werden rekursiv gelesen.
   - TIA Portal: mit dem PLC#-Add-in *PLC#* → *Doku erstellen* im Kontextmenü von Bausteinen oder Gruppen.
   - Im Tool: *Dateien öffnen…* liest `.TcPOU`-, `.TcDUT`-, `.TcGVL`-, `.scl`-, `.db`- und `.udt`-Dateien.
2. **Vorschau:** Die Doku erscheint als Vorschau. Große Gruppen werden im Hintergrund mit Fortschrittsbalken gelesen; *Abbrechen* beendet das Lesen.
3. **Inhalt:** *Inhalt* wählt die Bereiche der Schnittstelle (Eingänge, Ausgänge, Durchgänge, Statisch, Konstanten, Temp), Regionen, Schrittketten, ein Mermaid-Diagramm der Schrittketten, Aufrufe und die Sprache der Überschriften (Englisch oder Deutsch). Die Vorschau folgt sofort.
4. **Speichern:** *Markdown* oder *HTML* wählen und *Speichern unter…* klicken. Ein Baustein ergibt eine Datei; mehrere Bausteine ergeben eine Datei mit Titel und Inhaltsverzeichnis. *Kopieren* legt den Markdown-Text in die Zwischenablage.

## Was dokumentiert wird

- **Kopf:** Name, Art und Nummer, Pfad im Projekt, Sprache, Titel, Version und Autor (TIA), Kommentar vor der ersten Deklaration, bei Instanz-DBs der zugrunde liegende Funktionsbaustein.
- **Schnittstelle:** je Bereich eine Tabelle mit Name, Datentyp, Startwert und Kommentar. Strukturen stehen eingerückt unter ihrem Element (HTML: aufklappbar). Etiketten zeigen *Remanent*, *Persistent* und *Einstellwert* (TIA-Attribut `S7_SetPoint`).
- **Gliederung:** Regionen (`{region}` in TwinCAT, `REGION` in SCL) als eingerückte Liste.
- **Schrittketten:** `CASE`-Schrittketten mit Schrittnummer, Name (Kommentar am Schritt) und Übergängen zu den Folgeschritten; wahlweise als Mermaid-Diagramm (GitHub, VS Code und viele Wikis zeichnen es).
- **Aufrufe:** Instanzen mit Funktionsbaustein-Typ und aufgerufene Bausteine (TIA: `"FC_Name"(...)`).

## Gut zu wissen

- Gelesen wird nur SCL/ST-Code. KOP/FUP-Netzwerke von TIA-Bausteinen erscheinen nur mit Kopf und Schnittstelle.
- Die HTML-Datei ist eigenständig (Formatierung eingebettet, keine Skripte) und lässt sich verschicken oder in ein Wiki stellen.
- Know-how-geschützte TIA-Bausteine lassen sich nicht exportieren und werden übersprungen.

---

> Edition: Pro · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
