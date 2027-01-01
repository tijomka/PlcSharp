# Datenschutzerklärung für PLC#

Stand 27.12.2026

## 1. Verantwortlicher

Verantwortlich ist der Anbieter von PLC#; Name und Anschrift stehen im **Impressum unter https://plcsharp.dev/impressum.html**.
E-Mail: support@plcsharp.dev

Einen Datenschutzbeauftragten haben wir nicht bestellt; dazu besteht keine Pflicht.

## 2. Kurz gesagt

PLC# arbeitet lokal. Deine Projekte, Programme, Variablen und Steuerungsdaten bleiben auf deinen eigenen Geräten und werden von uns weder hochgeladen noch gespeichert noch ausgewertet. Es gibt keine Telemetrie, keine Nutzungsstatistik und keine Werbe-Tracker. Ins Internet geht PLC# nur für die Lizenz und die Update-Prüfung – und darüber hinaus nur, wenn du es selbst einrichtest: im optionalen AI-Chat mit einem Cloud-Anbieter (Abschnitt 6), in Dashboards mit einer eingebetteten Webseite und beim Senden von Meldungen des Messengers an einen Webservice (beides Abschnitt 9).

## 3. Lizenz (Aktivierung, Prüfung)

Beim Aktivieren und beim regelmäßigen Abgleich (höchstens einmal täglich) überträgt PLC# an den Lizenzdienst von Dodo Payments:

- den Lizenzschlüssel,
- eine aus der Hardware abgeleitete, nicht umkehrbare Gerätekennung,
- den Gerätenamen (Computername) zusammen mit einer Kurzform dieser Kennung, damit du deine aktivierten Geräte im Kundenportal unterscheiden kannst,
- die Produktkennung der Edition,
- technisch bedingt deine IP-Adresse.

Zweck ist die Prüfung, ob die Lizenz gültig ist und wie viele Geräte aktiviert sind. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung). Die Testversion arbeitet ohne Verbindung; ihr Zustand wird nur lokal in der Registry gespeichert.

## 4. Kauf

Lizenzen kaufst du im Shop von Dodo Payments. Dodo Payments ist Händler (Merchant of Record) und verarbeitet Name, E-Mail-Adresse, Rechnungsanschrift und Zahlungsdaten in eigener Verantwortung. Wir erhalten von Dodo Payments die Angaben, die wir für die Lizenzverwaltung und den Support brauchen (z. B. Name, E-Mail-Adresse, gekaufte Edition, Lizenzschlüssel). Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Es gilt zusätzlich die Datenschutzerklärung von Dodo Payments (dodopayments.com).

## 5. Update-Prüfung

Höchstens einmal täglich fragt PLC# bei GitHub (GitHub Inc., USA) ab, ob eine neue Version verfügbar ist. Dabei werden keine Lizenz-, Geräte- oder Projektdaten übertragen; technisch bedingt erhält GitHub deine IP-Adresse. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an sicherer, aktueller Software). Die Prüfung lässt sich in den Einstellungen abschalten. Downloads von Updates kommen ebenfalls von GitHub.

## 6. AI-Chat (optional)

Der AI-Chat ist optional. Mit einem **lokalen Modell** (z. B. Ollama oder LM Studio auf deinem Rechner) bleiben alle Daten auf deinem Gerät; der Chat arbeitet dann ohne Internet.

Wählst du selbst einen **Cloud-Anbieter** (Anthropic, OpenAI, Google) und trägst deinen eigenen API-Schlüssel ein, sendet PLC# deine Nachrichten, angehängte Dateien und die Ergebnisse der Werkzeuge, die die KI aufruft (z. B. Variablennamen, Werte, Diagnosedaten), direkt an diesen Anbieter. Wir erhalten davon nichts. Der Anbieter verarbeitet die Daten in eigener Verantwortung nach seinen Bedingungen und seiner Datenschutzerklärung; im kostenlosen Kontingent von Google AI Studio darf Google Eingaben zur Verbesserung nutzen. Dasselbe gilt für die KI-Hilfen im Baustein-Editor: *Kommentare übersetzen* sendet nur die Kommentartexte, *Baustein erklären* den Code des Bausteins. Schlüssel und Chats speichert PLC# nur lokal, beide verschlüsselt für deinen Windows-Benutzer.

## 7. App PLC# Remote (optional)

Die Android-App *PLC# Remote* verbindet sich ausschließlich mit PLC# Companion auf deinem eigenen PC, direkt über WLAN oder Bluetooth und verschlüsselt. Es gibt keinen Server dazwischen, die App sendet nichts an uns oder an andere Stellen im Internet.

- **Kamera:** nur zum Lesen des QR-Codes beim Koppeln. Das Bild wird auf dem Smartphone ausgewertet und nicht gespeichert.
- **Bluetooth und Netzwerk:** nur für die Verbindung zu deinem PC. Die App sucht nicht nach Geräten in der Umgebung und fragt keinen Standort ab.
- **Meldungen des Messengers** (wenn eingeschaltet): kommen direkt von deinem PC und erscheinen als Benachrichtigung, je nach Einstellung von Android auch auf dem Sperrbildschirm. Die App merkt sich nur, welche Meldungen sie zuletzt erhalten hat, nicht deren Inhalt.
- **Fingerabdruck, Gesicht oder PIN** (wenn eingeschaltet): prüft Android. Die App erfährt nur, ob die Prüfung erfolgreich war.
- **Gespeichert** werden auf dem Smartphone der Name und die Adresse deines PCs, der Schlüssel der Kopplung (geschützt durch Android), deine Einstellungen und noch nicht übertragene Einträge des Abnahmeprotokolls. Die Companion speichert je gekoppeltem Smartphone Name, Plattform, Zeitpunkt der Kopplung und der letzten Verbindung sowie den Schlüssel (geschützt für deinen Windows-Benutzer). Entfernst du das Smartphone in der Companion oder deinstallierst du die App, werden diese Angaben dort gelöscht.

## 8. Absturzberichte

Bei einem Programmfehler legt PLC# einen Bericht auf deinem PC ab (höchstens 20, die ältesten werden gelöscht). Benutzername, Computername, Pfade und Schlüssel werden dabei unkenntlich gemacht. Der Bericht wird **nicht automatisch gesendet**: Du siehst ihn vorher vollständig und entscheidest selbst, ob du ihn uns über GitHub oder per E-Mail schickst.

## 9. Eingebettete Webseiten, Webservice des Messengers und Links

Bettest du in ein Dashboard eine Webseite oder Kamera ein, ruft PLC# diese Adresse direkt auf. Der Betreiber erhält dabei wie in jedem Browser deine IP-Adresse und kann Cookies setzen; sie liegen in einem eigenen Browser-Profil auf deinem PC.

Der Messenger kann Meldungen zusätzlich an einen Webservice senden. Das ist ausgeschaltet, bis du es für eine Meldung einrichtest. PLC# überträgt dann bei jedem Auslösen und bei *Senden testen* direkt an die von dir eingetragene Adresse:

- die Nachricht, deren Inhalt du festlegst (z. B. Titel, Text, Name der Verbindung, Zeitpunkt und Werte von Variablen),
- die Anmeldedaten, die du dafür hinterlegst,
- technisch bedingt deine IP-Adresse.

Wir erhalten davon nichts. Für den Inhalt und die Wahl des Empfängers bist du bzw. dein Unternehmen verantwortlich. Bei einer Adresse mit `http://` ist die Übertragung unverschlüsselt, nimm deshalb möglichst `https://`. Kennwort bzw. Token und den Verlauf der letzten 200 Meldungen speichert PLC# nur lokal, beides verschlüsselt für deinen Windows-Benutzer.

Links zu Herstellerseiten, zur Dokumentation oder zu einer Google-Suche öffnet PLC# nur auf deinen Klick in deinem Browser.

## 10. Was auf deinem PC gespeichert wird

PLC# speichert Einstellungen, Tabellen, Dashboards, Aufzeichnungen und Zwischenspeicher nur lokal in deinem Windows-Benutzerprofil. Einige dieser Dateien können Namen von Personen enthalten, wenn du sie einträgst oder den vorgeschlagenen Windows-Benutzernamen übernimmst:

- **Abnahmeprotokoll und IO-Check:** wer einen Punkt wann geprüft hat,
- **Schreibprotokoll:** welcher Wert wann von welchem Tool in die Steuerung geschrieben wurde, bei der App mit dem Namen des Smartphones. Es wird nicht automatisch gelöscht, weil es bei der Inbetriebnahme als Nachweis dient; du kannst die Dateien jederzeit selbst löschen.

Für diese Angaben bist du bzw. dein Unternehmen verantwortlich. Wir haben keinen Zugriff darauf.

## 11. Feedback und Kontakt

Feedback und Kontakt öffnen nur auf deinen Klick deinen Browser (GitHub Issues/Discussions) oder dein E-Mail-Programm. Was du dort absendest, bestimmst du selbst. E-Mails an uns verwenden wir nur, um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO), und löschen sie, wenn sie dafür nicht mehr gebraucht werden und keine Aufbewahrungspflicht besteht. E-Mails an support@plcsharp.dev leitet der Dienst Cloudflare an unser Postfach bei Google (Gmail) weiter.

## 12. GitHub-Repository

Die Projektseite und die Downloads liegen bei GitHub. Beim Aufruf dieser Seiten verarbeitet GitHub Daten in eigener Verantwortung nach der eigenen Datenschutzerklärung. Wir selbst setzen dort keine Tracker ein.

## 13. Übermittlung in Drittländer

Dodo Payments, GitHub, Microsoft, Cloudflare und Google sowie die von dir gewählten KI-Anbieter (Abschnitt 6) können Daten auch außerhalb der EU verarbeiten, insbesondere in den USA. Grundlage sind die Garantien dieser Anbieter, etwa Standardvertragsklauseln der EU-Kommission bzw. eine Zertifizierung nach dem EU-US Data Privacy Framework.

## 14. Speicherdauer

Lizenzdaten bleiben gespeichert, solange die Lizenz besteht, und danach so lange, wie gesetzliche Aufbewahrungspflichten es verlangen. Was PLC# auf deinem Gerät speichert (Einstellungen, Lizenzzustand, Zwischenspeicher), kannst du jederzeit selbst löschen: beim Entfernen von PLC# im Setup den Haken bei „Einstellungen, Snippets und Vorlagen behalten“ entfernen, dann werden alle Daten der Tools gelöscht; der Lizenzzustand bleibt für eine spätere Installation in der Registry (unter `HKEY_CURRENT_USER\SOFTWARE`, verschlüsselt und unter einem berechneten Namen); wie du ihn entfernst, sagen wir dir auf Anfrage per E-Mail. Die Aktivierung beim Lizenzdienst geben wir auf Anfrage per E-Mail frei.

## 15. Deine Rechte

Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Schreib dazu an die oben genannte E-Mail-Adresse. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, z. B. bei der Behörde deines Wohnorts oder der für unseren Sitz zuständigen.
