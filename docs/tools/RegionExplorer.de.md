<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# RegionExplorer

[← Zurück zu PLC#](../../README.de.md) · [English](RegionExplorer.md)
<!-- summary: Gliederung des offenen Bausteins mit benutzerdefinierten Regionen und Schrittketten – ein Klick springt zur Zeile. Für alle Bausteine und Sprachen: ST, C#, XML … -->
<!-- edition: Basic | Gliederung mit Regionen, ein Klick springt zur Zeile -->
<!-- edition: Pro | Schrittketten in der Gliederung und eigene Regeln -->

Zeigt die Gliederung des geöffneten SPS-Bausteins als Baum: Regionen, Schrittketten und benutzerdefinierte Regeln. Ein Klick springt an die Stelle im ST-Editor. In der Companion zeigt der RegionExplorer die Gliederung einer Datei samt Code-Vorschau.

## So geht's

1. **Öffnen:** *PLC# → Code → RegionExplorer*. Das Fenster folgt immer dem aktiven Editor.
2. **Regionen anlegen:** Im ST-Code `{region "Name"}` … `{endregion}`, in SCL `REGION Name` … `END_REGION`.
3. **Springen:** Knoten anklicken – der Editor springt zur Zeile.
4. **Aufklappen:** Die Knöpfe im Kopf klappen alle Knoten auf oder zu.
5. **Filtern:** Das Suchfeld zeigt nur Regionen und Schritte, deren Name den Text enthält, samt ihren Eltern. *Esc* leert die Suche.

## In der Companion

- **Wie in Visual Studio:** Der RegionExplorer folgt dem aktiven Baustein-Editor (z. B. aus der Projektmappe geöffnet), auch ungespeicherte Änderungen. Ein Klick springt an die Stelle im Editor.
- **Methoden und Aktionen** einer TcPOU erscheinen als eigene Knoten.
- **Ohne offenen Editor:** über *Durchsuchen …* eine TcPOU-, ST- oder SCL-Datei wählen (lädt beim Speichern neu). Ein Klick zeigt den Code des Knotens unten als Vorschau, ein Doppelklick öffnet ihn im Baustein-Editor (Pro).

## Schrittketten (Pro)

*Schrittketten* einschalten: Jedes `CASE … OF` erscheint unter seiner Region, die Schritte darunter. Name eines Schritts ist der Kommentar hinter dem Label (`10: // Warten auf Start`), sonst die erste `IF`-Bedingung.

## Eigene Regeln (Pro)

Über *Regeln* lassen sich eigene Gliederungen per regulärem Ausdruck definieren, z. B. für Kommentar-Banner oder XML-Elemente.

- *Globale Regeln bearbeiten …* öffnet `%AppData%\PlcSharp\RegionRules.json`.
- *Regeln des Repositorys bearbeiten …* öffnet `.plcsharp\regions.json` im Repository – so teilt das ganze Team dieselben Regeln über Git.
- Fehlerhafte Regeln sind im Dropdown mit einem Warnsymbol markiert, der Tooltip nennt den Fehler.

## Gut zu wissen

- Fehler in der Struktur (z. B. eine nicht geschlossene Region) erscheinen als eigener Knoten mit Warnsymbol.

> Edition: Basic (Schrittketten und Regeln: Pro) · Umgebung: Beckhoff TwinCAT, Siemens SCL (Companion)
