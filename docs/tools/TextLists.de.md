<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# Textlisten

[← Zurück zu PLC#](../../README.de.md) · [English](TextLists.md)
<!-- summary: Texte zu Nummern einmal pflegen und in mehreren Tools verwenden, zum Beispiel für Fehlernummern im Messenger. -->

Eine Textliste ordnet Nummern Texte zu. Der *Messenger* liest eine Nummer aus der Steuerung und zeigt den passenden Text, z. B. zur Fehlernummer die Störung.

## So geht's

1. **Liste anlegen:** *Neue Textliste*, bei Bedarf in farbigen Ordnern und Unterordnern wie bei CodeSnippets.
2. **Zeilen:** *Zeile anlegen* nimmt die nächste freie Nummer, Nummer und Text direkt in der Tabelle ändern. `Enter` in der letzten Zeile legt eine weitere an.
3. **Spalten:** *Spalte anlegen* ergänzt eine Textspalte, z. B. für eine zweite Sprache. Ein Klick auf den Namen benennt sie um.
4. **Excel:** Zeilen mit `Strg+C` und `Strg+V` übernehmen, die Nummer steht in der ersten Spalte. Vorhandene Nummern werden überschrieben.
5. **Verwenden:** Im Messenger als Inhalt *Text aus einer Textliste* wählen, dazu Liste, Spalte und die Variable mit der Nummer.

## Hinweise

- **Doppelte Nummern** sind markiert, es gilt die erste Zeile.
- **Fehlt ein Text** in der gewählten Spalte, gilt die erste gefüllte Spalte der Zeile. Fehlt die Nummer, nennt die Meldung die Nummer.
- **Suche** findet Namen, Nummern und Texte; `Strg+Z` und `Strg+Y` gehen für alle Änderungen.
- **Visual Studio und Companion** verwenden dieselben Listen.

> Edition: Pro · Umgebung: Herstellerneutral
