<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Case-Of Refresh

[← Zurück zu PLC#](../../README.de.md) · [English](CaseOfRefresh.md)
<!-- summary: CASE-Schrittkette per Tastenkürzel neu nummerieren – alle Sprünge ziehen automatisch mit. -->
<!-- edition: Basic | Schrittketten in Visual Studio/XAE und in der Companion neu nummerieren -->
<!-- edition: Pro | Hotkey direkt im SCL-Editor des TIA Portals -->

Nummeriert die Schritte einer CASE-Schrittkette neu und passt alle Sprünge (`Schritt := 30;`) mit an. Praktisch, wenn ein Schritt eingefügt wurde und die Nummern wieder gleichmäßig sein sollen.

## So geht's (Visual Studio, XAE Shell)

1. **Markieren:** Im ST- oder SCL-Editor die Schritte markieren – am besten inklusive der `CASE`-Variable.
2. **Ausführen:** `Strg+Alt+Umschalt+R`, Kontextmenü oder *PLC# → Code → Case-Of Refresh*.
3. **Prüfen:** Die optionale Vorschau zeigt als Popup jeden geänderten Schritt und Sprung (alt → neu, mit Zeile). Die Schrittweite lässt sich dort ändern (Standard 1, wird für Visual Studio und Companion gemerkt).
4. **Übernehmen:** Der markierte Code wird in einem Schritt ersetzt – `Strg+Z` macht alles rückgängig.

## So geht's (Companion, TIA Portal)

- Im Baustein-Editor der Companion: Schritte markieren, Rechtsklick → *Case-Of Refresh* oder `Strg+Alt+Umschalt+R`. Die Markierung wird in einem Schritt ersetzt (`Strg+Z`), die Schrittweite kommt aus dem Case-Of-Refresh-Tool.
- Im Tool *Case-Of Refresh* der Companion den Code einfügen und das Ergebnis kopieren.
- Im TIA-SCL-Editor direkt (ab **Pro**, Funktion „Direkte Hotkeys im TIA-Portal“): Schritte markieren und `Strg+Alt+Umschalt+R` drücken (siehe *QuickCommand*). In Basic den Code stattdessen im Tool *Case-Of Refresh* der Companion einfügen; der Hotkey zeigt nur einen Hinweis.

## Regeln

- Die erste Schrittnummer der Markierung bleibt erhalten, die folgenden werden mit der Schrittweite hochgezählt.
- Die Schrittvariable ist der Ausdruck zwischen `CASE` und `OF`, z. B. `nStep` oder `#Step`.
- Nur die äußere CASE-Ebene wird nummeriert, verschachtelte CASE bleiben unberührt.
- Nicht geändert und als Hinweis gemeldet: relative Sprünge (`Step := Step + 10;`), Listen (`1, 2:`) und Bereiche (`1..5:`).
- Code außerhalb der Markierung bleibt unverändert.

> Edition: Basic (Hotkey direkt im TIA-Portal: Pro) · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
