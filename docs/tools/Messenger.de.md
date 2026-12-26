<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# PLC# Messenger

[← Zurück zu PLC#](../../README.de.md) · [English](Messenger.md)
<!-- summary: Meldet sich, sobald in der Steuerung etwas passiert – als Windows-Benachrichtigung, Pop-up oder auf dem Smartphone, auch bei gesperrtem Bildschirm. -->
<!-- edition: Pro | Meldungen mit Auslöser, Sperrzeit und Textlisten am PC und auf dem Smartphone -->
<!-- edition: Ultimate | Meldungen zusätzlich als XML oder JSON per HTTP oder HTTPS an einen Server senden -->
<!-- remote: Meldungen auch bei gesperrtem Smartphone empfangen, anlegen, bearbeiten und duplizieren. -->

Überwacht Bedingungen in der Steuerung und meldet sich, sobald eine erfüllt ist: Öltemperatur zu hoch, Magazin leer, Schrittkette steht. Der Messenger liest nur, er schreibt nie in die Steuerung.

## So geht's

1. **Verbindung einschalten:** Links stehen alle gespeicherten Steuerungsverbindungen. *Online* daneben startet die Überwachung. Sie läuft weiter, wenn das Fenster geschlossen ist, und beginnt nach einem Neustart von selbst.
2. **Meldung anlegen:** *Neue Meldung*, bei Bedarf in Ordnern und Unterordnern. In der Companion geht das auch im Projektbaum unter *Messenger*.
3. **Auslöser:** Ein Ausdruck mit Variablen in geschweiften Klammern, z. B. `{GVL.fTemp} > 80 AND {GVL.bAutomatic}`. Der Knopf daneben öffnet den Ausdruckseditor. Gemeldet wird, wenn der Ausdruck wahr **wird**, nicht solange er wahr ist.
4. **Anzeigen:** *Am PC* als Windows-Benachrichtigung oder Pop-up-Fenster, *In der App PLC# Remote* oder beides. *Testen* zeigt die Meldung sofort.
5. **Titel und Inhalt:** Text mit Variablen, `:1` steht für eine Nachkommastelle: `Temperatur {GVL.fTemp:1} °C`. Oder *Text aus einer Textliste*: Eine numerische Variable wählt die Zeile, z. B. eine Fehlernummer (siehe *Textlisten*).

## Aktivierung und Sperrzeit

- **Fix:** Ein Häkchen schaltet die Meldung ein und aus.
- **Ausdruck:** Die Meldung ist nur aktiv, solange der Ausdruck wahr ist, z. B. nur im Automatikbetrieb.
- **Sperrzeit:** So lange kommt dieselbe Meldung nicht noch einmal, mindestens 10 s, höchstens 24 h. Ein falsch gewählter Auslöser flutet damit weder PC noch Smartphone. Unterdrückte Auslösungen werden gezählt und stehen bei der nächsten Meldung.
- **Ausschalten** direkt im Pop-up oder in der Benachrichtigung auf dem Smartphone.

## Kopieren

`Strg+C` und `Strg+V` kopieren Meldungen und ganze Ordner, auch in eine andere Verbindung und zwischen Visual Studio und Companion. *Duplizieren* legt eine Kopie daneben an. In derselben Verbindung ist die Kopie zunächst ausgeschaltet, damit nichts doppelt meldet.

## Webservice (Ultimate)

Unter *Webservice* sendet eine Meldung zusätzlich eine Nachricht an einen Server. Auslöser und Sperrzeit sind dieselben. Vor dem Senden setzt PLC# die aktuellen Werte ein.

| Format | Variablen | Beispiel |
|---|---|---|
| XML | geschweifte Klammern | `<temp>{GVL.fTemp:1}</temp>` |
| JSON | Spitzklammern | `"temp": <GVL.fTemp:1>` |

- *Einfügen …* ergänzt Titel, Text, Name, Verbindung oder Zeit der Meldung.
- Der Editor prüft laufend, ob die Nachricht gültig ist. *Senden testen* schickt sie einmal und zeigt die Antwort des Servers.
- Anmeldung: keine, Basic, Bearer oder eigener Header. Kennwort und Token werden verschlüsselt gespeichert und nie angezeigt.
- Antwortet der Server nicht, folgen zwei weitere Versuche. *Letzte Meldungen* zeigt, was angekommen ist.
- Über `http://` geht die Nachricht samt Anmeldung unverschlüsselt durchs Netz; `https://` verwenden, wo es geht.

## Auf dem Smartphone

Die Seite *Messenger* der App zeigt Verbindungen, Ordner und Meldungen; anlegen, bearbeiten, duplizieren und löschen geht auch dort. Der Schalter *Im Hintergrund empfangen* hält eine zweite, reine Empfangsverbindung offen: Meldungen kommen dann auch bei gesperrtem Bildschirm. Android zeigt dafür dauerhaft eine Benachrichtigung an. Was während einer Unterbrechung kam, wird nachgereicht (höchstens 20 Meldungen, nicht älter als 24 h). PLC# Companion muss laufen und erreichbar sein.

**Für die Instandhaltung:** Im WLAN der Firma kommen Meldungen überall dort an, wo das Arbeitssmartphone Empfang hat, nicht nur an der Maschine. Mehrere gekoppelte Smartphones können gleichzeitig empfangen. Außerhalb des Firmennetzes kommt nichts an; was in dieser Zeit gemeldet wurde, wird nachgereicht. Die Verbindung ist verschlüsselt und läuft direkt zum PC, ohne Server dazwischen. Angaben für die IT: siehe *PLC# Remote-Control*.

## Hinweise

- **Companion und Visual Studio zugleich:** Nur ein Programm überwacht, nichts kommt doppelt. Einstellungen gelten in beiden.
- **„Nicht stören“ in Windows** hält Benachrichtigungen zurück; das Pop-up-Fenster erscheint trotzdem.
- **Letzte Meldungen** zeigt die letzten 200 mit Zeit und Text.

> Der Messenger ist kein Alarmsystem: Ist der PC aus oder das Netz gestört, kommt keine Meldung. Für Personenschutz und Störmeldungen der Anlage gelten deren eigene Einrichtungen.

> Edition: Pro (Webservice: Ultimate) · Umgebung: Beckhoff TwinCAT (ADS), Siemens und andere über OPC UA
