<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Deklarationen

[← Zurück zu PLC#](../../README.de.md) · [English](DeclarationEditor.md)
<!-- summary: Variablen von Baustein, GVL oder DUT als übersichtliche Tabelle bearbeiten statt im Text zu scrollen. -->

Zeigt die Variablen des geöffneten Bausteins (POU, Methode, GVL oder DUT) als Tabelle mit Bereichen – Eingänge, Ausgänge, Ein-/Ausgänge, Statisch, Persistent, Temporär, Konstanten bzw. Global oder Strukturelemente. Änderungen gehen sofort in den Deklarationsteil zurück; Kommentare, Pragmas und Formatierung der anderen Zeilen bleiben unverändert.

## So geht's

1. **Öffnen:** In Visual Studio bzw. der XAE Shell *PLC# → Beckhoff → Deklarationen*, in der Companion das Tool *Deklarationen*. Die Tabelle folgt dem Baustein im Editor (in der Companion dem gewählten Abschnitt).
2. **Bearbeiten:** Name, Typ, Initialwert, Adresse (`%I*`, `I*` oder `AT %QX0.1`) und Kommentar direkt in der Zelle ändern; Enter übernimmt, Esc verwirft.
3. **Hinzufügen:** *Variable* (oder Einfg) fügt im Bereich der Auswahl `newVar1 : BOOL` ein und markiert den Namen; das „+“ am Bereichskopf fügt in genau diesem Bereich ein. Fehlt der Bereich im Code (z. B. `VAR_IN_OUT`), wird er an der passenden Stelle angelegt.
4. **Verschieben:** Am Griff links neben dem Namen in einen anderen Bereich oder vor eine andere Variable ziehen – Pragmas und Kommentarzeilen darüber wandern mit. Alternativ Rechtsklick → *Verschieben nach*.
5. **Löschen:** Entf oder Papierkorb. Jede Änderung ist ein Rückgängig-Schritt (Knöpfe oder Strg+Z/Strg+Y außerhalb der Textfelder) und im Editor ein Einfügeschritt.
6. **OPC UA:** Das Häkchen setzt `{attribute 'OPC.UA.DA' := '1'}` über die Variable, Abwählen entfernt es.
7. **In den Code ziehen:** Variable am Griff in einen Editor ziehen fügt den Namen ein – bei einer GVL mit `qualified_only` als `GVL.Variable`.
8. **Online (Companion):** *Online* zeigt Aktualwert und eine Spalte für vorbereitete Werte. Bei Funktionsbausteinen und Strukturen die Instanz eingeben (z. B. `MAIN.fbAxis`). *Einmal schreiben* schreibt alle vorbereiteten Werte genau einmal in die Steuerung – erst nach einer Rückfrage mit der Liste der Werte.
9. **Eingabezeile:** Unten in der Tabelle *Variable hinzufügen …* eine Zeile eintippen, z. B. `Lampe AT %Q0.1 : BOOL // Kontrolllampe`, und Enter drücken. Eingänge (`%I…`) sind links gold markiert, Ausgänge (`%Q…`) lachsrot. Der Knopf in der Typ-Zelle erscheint beim Überfahren und schlägt Typen vor.
10. **TIA Portal (Companion):** Doppelklick auf einen PLC-Datentyp, einen globalen DB oder eine PLC-Variablentabelle im Projektbaum öffnet sie hier. Variablentabellen erscheinen als `VAR_GLOBAL` (Variablen mit Adresse) und `VAR_GLOBAL CONSTANT` (Anwenderkonstanten). Der gelbe Blitz speichert in TIA Portal – bei Variablentabellen erst nach einer Rückfrage mit der Liste der Änderungen. *Online-Tabelle* zeigt die Aktualwerte.

## Gut zu wissen

- Variablen, die sich eine Zeile mit anderem Code teilen (`a : INT; b : INT;`), lassen sich bearbeiten, aber nicht verschieben oder löschen.
- Ein vorhandenes `{attribute 'OPC.UA.DA' := '0'}` (ausdrücklich gesperrt) bleibt beim Abwählen stehen; Anhaken macht `'1'` daraus.
- Online verbindet die Companion über ADS mit der ersten ADS-Verbindung aus *Steuerungsverbindungen*, sonst mit der lokalen PLC (Port 851). Konstanten, `VAR_TEMP` und `VAR_IN_OUT` werden nicht geschrieben.
- Schreiben verändert den Zustand der Maschine: nur in einem sicheren Zustand verwenden.

> Edition: Pro · Umgebung: Beckhoff TwinCAT
