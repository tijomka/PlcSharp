<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# SCL-Prüfung

[← Zurück zu PLC#](../../README.de.md) · [English](SclLinter.md)
<!-- summary: Prüft SCL-Quellen in Millisekunden auf Strukturfehler – bevor sie ins TIA Portal gehen. -->

Prüft SCL-Quellen lokal auf Strukturfehler, bevor sie in TIA Portal importiert werden – ohne TIA und in Millisekunden.

## So geht's

1. In der Companion *SCL-Prüfung* öffnen.
2. SCL-Code einfügen, z. B. aus dem TIA-SCL-Editor kopiert.
3. *Prüfen* klicken. Die Liste zeigt Fehler und Warnungen mit Zeile und Spalte.

In Visual Studio läuft dieselbe Prüfung automatisch beim Tippen in `.scl`-, `.db`- und `.udt`-Dateien (Wellenlinien und Fehlerliste).

## Was geprüft wird

- Bausteinköpfe und -enden (`FUNCTION_BLOCK` … `END_FUNCTION_BLOCK`, `BEGIN`)
- Paare wie `IF`/`END_IF`, `CASE`/`END_CASE`, `REGION`/`END_REGION`, `VAR`/`END_VAR`
- Klammern, offene Kommentare, Strings und Attribute
- Fehlende Semikolons, `=` statt `:=` bei Zuweisungen

## Gut zu wissen

- Die Prüfung ersetzt nicht den TIA-Compiler: Typfehler oder unbekannte Variablen meldet erst TIA beim Übersetzen.

> Edition: Ultimate · Umgebung: Siemens TIA Portal
