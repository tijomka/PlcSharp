<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# TCP/IP-Chat

[← Zurück zu PLC#](../../README.de.md) · [English](TcpChat.md)
<!-- summary: Scanner, Drucker und andere Geräte über TCP oder UDP testen – Nachrichten senden und Antworten sehen wie in einem Chat. Kostenlos mit einer Verbindung. -->
<!-- edition: Free | Chat über TCP oder UDP mit einer Verbindung, HEX, Sonderzeichen, Verlauf und Ping – auch ohne Lizenz -->
<!-- edition: Pro | Mehrere Verbindungen, TCP-Server, CSV-Export und Verbindungen in der Projektmappe -->
<!-- remote: Nachrichten an Geräte senden, die der PC erreicht, mit Steuerzeichen und HEX. -->

Verbindet sich über TCP oder UDP mit einem Gerät im Netzwerk (z. B. Scanner von Cognex, Keyence oder Sick, Drucker von Videojet oder Wolke) und zeigt die Kommunikation wie einen Chat. So ist das Protokoll geklärt, bevor der Baustein in der SPS entsteht.

## So geht's

1. **Verbindung anlegen:** Auf der Startseite des Tools, in der Companion auch über das Menü *Projekt › TCP/IP-Chat: Verbindung hinzufügen* oder per Rechtsklick auf *TCP/IP-Chat* im Projektbaum. Adresse, Port und TCP oder UDP eingeben; *Ping* prüft, ob das Gerät antwortet.
2. **Verbinden:** Doppelklick auf die Verbindung öffnet ihren Chat in einem eigenen Tab, der sich als Fenster abdocken lässt. *Online* (oben links) verbindet; Erfolg oder Fehler stehen im Chat. Verbundene Geräte tragen im Projektbaum einen grünen Punkt.
3. **Senden:** Nachricht eingeben und mit `Enter` oder *Senden* abschicken. Das Feld bleibt gefüllt, erneutes `Enter` sendet noch einmal; *X* leert es.
4. **Sonderzeichen:** *CR*, *LF*, *STX*, *ETX* und weitere (*…*) fügen das Zeichen am Cursor ein, `Umschalt+Enter` fügt CR LF ein. Auch getippt oder eingefügt werden `$02` (wie in TIA Portal und Hercules), `\r`, `\n`, `\t` und `\x02` umgewandelt; `Strg+Z` nimmt das zurück. Sonderzeichen erscheinen als farbige Marke.
5. **HEX:** Mit dem Haken wird byteweise eingegeben und angezeigt, z. B. `00 01 A2 5F`. Vorhandener Text wird umgewandelt.
6. **Verlauf:** `↑` und `↓` holen gesendete Nachrichten zurück, der Pfeil im Feld zeigt sie als Liste.
7. **Weitergeben:** *Exportieren* (Pro) speichert den Chat als CSV mit Zeit, Richtung, Text und HEX. Rechtsklick auf eine Nachricht kopiert sie, zeigt sie als Text/HEX oder übernimmt sie ins Eingabefeld.

## TCP-Server (Pro)

Manche Geräte bauen die Verbindung selbst auf. Dafür als Art *TCP-Server* wählen und den Port eingeben, auf dem PLC# warten soll. *Online* startet das Warten (gelber Punkt); der Chat nennt die Adressen dieses PCs, eine davon kommt ins Gerät. Verbindet es sich, wird der Punkt grün. Es ist immer ein Gerät verbunden; trennt es, wartet PLC# weiter. Fragt die Windows-Firewall beim ersten Mal, den Zugriff zulassen.

## Projektmappe (Pro)

Ist eine PLC#-Mappe geöffnet, speichert *In der Mappe speichern* die Verbindung in der `.plcsharp`-Datei. Sie erscheint dann nur mit dieser Mappe, auch bei Kollegen. Eigene Verbindungen bleiben immer sichtbar. Der Verlauf gesendeter Nachrichten bleibt auf dem eigenen PC.

## Hinweise

- **CodeSnippets:** Wiederkehrende Nachrichten lassen sich in CodeSnippets ablegen und per Drag & Drop ins Eingabefeld ziehen. Zeilenumbrüche werden dabei zu CR LF.
- **Schließen:** Das Schließen des Chats trennt die Verbindung (mit Rückfrage), ebenso das Beenden der Companion bzw. von Visual Studio. Der Chat selbst wird nicht gespeichert.
- **TCP** kennt keine Nachrichtengrenzen: Was mit höchstens 15 ms Pause eintrifft, erscheint als eine Nachricht. **UDP** hat keinen Verbindungsaufbau; *Bereit* heißt nur, dass gesendet werden kann.
- **Zeichensatz:** Latin-1, ein Zeichen ist ein Byte. Andere Zeichen (z. B. `€`) als HEX senden.

> Edition: alle (kostenlos mit einer Verbindung, auch ohne Lizenz; mehrere Verbindungen, TCP-Server, CSV-Export und Projektmappe: Pro) · Umgebung: Herstellerneutral, TCP und UDP
