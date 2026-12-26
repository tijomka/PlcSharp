<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Aktionshistorie

[← Zurück zu PLC#](../../README.de.md) · [English](ActionHistory.md)
<!-- summary: Eingaben in jedem Tool-Fenster schrittweise zurücknehmen und wiederholen – mit Strg+Z, Strg+Y oder per Klick in die Liste. SPS-Werte werden dabei nie geschrieben. -->
<!-- edition: Free | Rückgängig und Wiederholen in jedem Tool, Liste als Popup oder andockbares Fenster – auch ohne Lizenz -->

Jedes Tool-Fenster merkt sich, was Sie darin geändert haben: Werte der Steuertafel, Zeilen in Tabellen, Snippets, Ordner, Code. Die Aktionshistorie zeigt diese Schritte mit einer kurzen Beschreibung und nimmt sie einzeln oder bis zu einer bestimmten Stelle zurück.

## So geht's

1. **Rückgängig und Wiederholen:** `Strg+Z` nimmt die letzte Aktion im aktiven Fenster zurück, `Strg+Y` (oder `Strg+Umschalt+Z`) wiederholt sie. In der Companion stehen beide Befehle auch im Menü *Bearbeiten*, mit der Beschreibung der nächsten Aktion.
2. **Popup (Companion):** Der Knopf mit der Uhr oben rechts, links neben *Minimieren*, öffnet am Mauszeiger die Aktionen des aktiven Fensters. Sein Name steht oben.
3. **Fenster:** In Visual Studio/XAE unter *Erweiterungen* → *PLC#* → *Allgemein* → *Aktionshistorie*, in der Companion unter *Bearbeiten* → *Aktionshistorie öffnen* oder *Allgemein* → *Aktionshistorie*. Das Fenster lässt sich andocken und folgt immer dem Fenster, in dem Sie gerade arbeiten.
4. **Zu einer Stelle springen:** Die neueste Aktion steht oben. Ein Klick auf eine Aktion nimmt sie und alle neueren zurück; beim Darüberfahren sind die betroffenen Zeilen markiert.
5. **Wiederholen:** Zurückgenommene Aktionen bleiben leicht farbig in der Liste. Ein Klick wiederholt alles bis dorthin. Erst eine neue Aktion verwirft sie.

## Was in der Historie steht

- **Messenger, Textlisten:** Meldungen, Ordner, Listen, Zeilen und Spalten.
- **MotionPilot:** Werte der Steuertafel, Zeilen und Werte der Tabellen, Anordnung der Scopes – je Achse eine eigene Historie.
- **WatchTable:** Variablen, Tabellen und Ordner hinzufügen, löschen, verschieben und umbenennen, vorbereitete Werte.
- **CodeSnippets:** Snippets und Ordner hinzufügen, löschen, verschieben und bearbeiten.
- **QuickDashboard:** alle Änderungen im Bearbeitungsmodus.
- **IO Resolver:** Kanäle, Klemmen und Verknüpfungen.
- **Deklarationen, StepChain-Diagnose, Baustein-Editor:** jede Änderung am Code. Im Baustein-Editor laufen `Strg+Z` im Text und die Liste gemeinsam.

## Gut zu wissen

- **SPS-Werte werden nie geschrieben**, weder beim Zurücknehmen noch beim Wiederholen. Einen geschriebenen Wert setzt das *Schreibprotokoll* zurück.
- Nicht in der Historie stehen Knöpfe wie *Online*, Schreiben (Blitz), *Speichern*, *Scannen* sowie *Aktivieren*, *Freigeben* und Bewegen im MotionPilot.
- Solange Sie in einem Feld tippen, gehört `Strg+Z` dem Feld. Ist die Eingabe übernommen, geht es mit der Historie des Fensters weiter.
- Schnelle Änderungen desselben Werts (Schieberegler, Tippen an einer Stelle) sind eine Aktion.
- Je Fenster bleiben die letzten 100 Aktionen, bis es geschlossen wird. *Leeren* entfernt sie; die Werte bleiben, wie sie sind.
- Hat ein anderes Programm die Snippet-Datei geändert, steht das als *Außerhalb dieses Fensters geändert* in der Liste.

---

> Edition: alle (kostenlos, auch ohne Lizenz) · Umgebung: Beckhoff TwinCAT, Siemens TIA Portal
