<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# ST/SCL-Formatter

[← Zurück zu PLC#](../../README.de.md) · [English](StFormatter.md)
<!-- summary: Formatiert ST und SCL einheitlich per Tastenkürzel – Einrückung, Abstände, Schreibweise, ausgerichtete Deklarationen. -->

Formatiert ST-Code (TwinCAT) und SCL-Code (TIA Portal) einheitlich: Einrückung nach Blockstruktur, Leerzeichen um `:=` und Operatoren, Schlüsselwörter in einheitlicher Schreibweise und ausgerichtete Deklarationen und Zuweisungen. Geändert werden nur Leerraum und die Schreibweise von Schlüsselwörtern – Kommentare, Strings und Namen bleiben unverändert, der Code bleibt also gleich.

## So geht's (Visual Studio, XAE Shell)

1. Code im ST-Editor markieren – oder nichts markieren, dann wird der ganze Editorinhalt formatiert.
2. `Strg+Alt+Umschalt+F`, Kontextmenü oder *PLC# → ST/SCL-Formatter*.
3. `Strg+Z` macht das Formatieren in einem Schritt rückgängig.

Einstellungen: *Extras → Optionen → PLC# → ST/SCL Formatter* (Einrückung, Schlüsselwörter, Ausrichtung, Leerzeilen).

## So geht's (TIA Portal)

- Im SCL-Editor Code markieren und `Strg+Alt+Umschalt+F` drücken (die Companion muss laufen, siehe *QuickCommand*). Eingerückt wird mit 4 Leerzeichen, wie TIA selbst.

## So geht's (Companion)

- Code links einfügen oder tippen, rechts erscheint sofort das Ergebnis. *Kopieren* legt es in die Zwischenablage.
- Mit *TwinCAT* oder *TIA Portal* oben wählst du das Ziel: TwinCAT rückt standardmäßig mit Tab ein, TIA mit 4 Leerzeichen. Die Einstellungen gelten auch für den TIA-Hotkey.

## Beispiel

Vorher:

```
VAR
nStep:INT;
tTimeout:TON;
bStart:BOOL;
END_VAR
if bStart and nStep=0 then
nStep:=10;
end_if
case nStep of
10:
tTimeout(IN:=TRUE,PT:=T#5S);
if tTimeout.Q then
nStep:=20;
end_if
20:
nStep:=0;
end_case
```

Nachher (Standardeinstellungen, TwinCAT):

```
VAR
	nStep    : INT;
	tTimeout : TON;
	bStart   : BOOL;
END_VAR
IF bStart AND nStep = 0 THEN
	nStep := 10;
END_IF
CASE nStep OF
	10:
		tTimeout(IN := TRUE, PT := T#5S);
		IF tTimeout.Q THEN
			nStep := 20;
		END_IF
	20:
		nStep := 0;
END_CASE
```

## Regeln

- Eingerückt wird nach `IF/ELSIF/ELSE`, `CASE` (Labels eine Ebene, Anweisungen zwei Ebenen tiefer), `FOR`, `WHILE`, `REPEAT`, `VAR…END_VAR`, `STRUCT`, `UNION` und SCL-`REGION`. TwinCAT-`{region}` ist nur eine Faltmarke und rückt nicht ein.
- Fortsetzungszeilen (offene Klammer, Operator oder Komma am Zeilenende) werden eine Ebene tiefer gesetzt.
- Aufeinanderfolgende Deklarationen (`:`) und Zuweisungen (`:=`) werden ausgerichtet; eine Leerzeile beendet die Gruppe.
- Bei Aufrufen mit einem Parameter je Zeile stehen `:=` und `=>` der Formalparameter untereinander (Option *Parameter ausrichten*).
- Formatieren ist idempotent: ein zweiter Lauf ändert nichts mehr.

> Edition: Pro · Umgebung: Beckhoff TwinCAT und Siemens TIA Portal
