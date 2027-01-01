<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

# PLC# Remote-Control

[← Zurück zu PLC#](../../README.de.md) · [English](RemoteControl.md)
<!-- summary: Bedient die PLC# Companion vom Android-Smartphone: Werte, Dashboards, Scope, Code und Achsen direkt an der Maschine. -->

Mit der App **PLC# Remote** bedienst du die PLC# Companion vom Smartphone aus. An der Maschine sieht man Werte, Dashboards, Kurven und Code, ohne zum Laptop zu laufen. Die App spricht nur mit der Companion, nie direkt mit der Steuerung: Verbindungen, Projekte und Lizenz bleiben auf dem PC.

## So geht's

Die Seite ist in der Companion und in Visual Studio/XAE dieselbe. Der Dienst für das Smartphone läuft in der Companion; aus Visual Studio lässt sie sich mit einem Klick starten.

1. **Einschalten:** Seite *PLC# Remote-Control* öffnen und den Schalter links oben einschalten. Ausgeschaltet läuft nichts im Hintergrund.
2. **Smartphone koppeln:** *Smartphone koppeln* anklicken und in der App den QR-Code scannen oder Adresse und Code eintippen. Der Code gilt einmal und fünf Minuten lang.
3. **Verbinden:** Das gekoppelte Smartphone verbindet sich künftig von selbst, über WLAN oder Bluetooth. Es ist immer nur ein Smartphone verbunden.
4. **Trennen:** Der Eintrag in der Statusleiste zeigt das verbundene Smartphone, ein Klick darauf trennt es sofort.

## Verbindung

| Weg | Voraussetzung |
|---|---|
| WLAN | Smartphone und PC im selben Netz, PLC# Companion in der Windows-Firewall freigegeben. Ist sie gesperrt, zeigt die Seite das an und bietet die Freigabe an (einmalig, mit Administratorrechten) |
| Bluetooth | Smartphone in den Windows-Einstellungen mit dem PC gekoppelt; das WLAN des Smartphones bleibt frei. Braucht keine Freigabe in der Firewall und keine Administratorrechte |

**Welcher Weg wofür?** Im WLAN der Firma bleibt das Smartphone mit der Companion verbunden, solange es Empfang hat: Du bewegst dich frei durch Halle und Gebäude, das Netzwerk von Smartphone und PC bleibt dabei normal nutzbar. Bluetooth reicht nur wenige Meter und passt direkt an der Maschine oder dort, wo es kein gemeinsames Netz gibt.

- Die Steuerung selbst muss vom WLAN aus nicht erreichbar sein, das Smartphone spricht nur mit der Companion.
- Das Firmennetz muss Verbindungen vom WLAN zum PC zulassen (Port 52490). Getrennte Netze, etwa ein Gäste-WLAN, gibt die IT frei.
- Der PC sollte immer dieselbe Adresse behalten, die App merkt sie sich beim Koppeln.
- Achsen nur mit Sicht auf die Anlage bewegen, auch wenn die Verbindung weiter reicht.

**Die Verbindung ist immer verschlüsselt**, im WLAN genauso wie über Bluetooth. Abschalten lässt sich das nicht.

## Sicherheit: Angaben für die IT

| Thema | So ist es gelöst |
|---|---|
| Verschlüsselung | TLS 1.2 auf beiden Wegen. Unverschlüsselte Verbindungen nimmt die Companion nicht an |
| Echtheit des PCs | Die Companion hat ein eigenes Zertifikat, das sich die App beim Koppeln merkt. Meldet sich ein anderer Rechner unter der Adresse, bricht sie ab |
| Anmeldung | Kopplungscode mit 16 Zeichen: gilt einmal und fünf Minuten, nach fünf falschen Eingaben ist er gesperrt. Danach hat jedes Smartphone seinen eigenen Schlüssel |
| Ablage der Schlüssel | Am PC verschlüsselt für den Windows-Benutzer, auf dem Smartphone geschützt durch den Schlüsselspeicher von Android |
| Kein Server dazwischen | Smartphone und PC sprechen direkt miteinander, ohne Cloud und ohne Internet |
| Netzwerk | Eingehend TCP-Port 52490 am PC, nur für PLC# Companion und nur, solange die Fernbedienung mit WLAN eingeschaltet ist |
| Rechte | Die Companion läuft ohne Administratorrechte. Nur die Freigabe in der Windows-Firewall braucht sie einmal |
| Verlorenes Smartphone | In der Companion aus der Liste entfernen, es kommt ohne neue Kopplung nicht mehr hinein |
| Nachvollziehbar | Jeder Schreibzugriff steht mit dem Namen des Smartphones im Schreibprotokoll |

Empfehlungen für das Firmennetz:

- Den Port nur aus dem WLAN-Bereich der Arbeitssmartphones zum PC freigeben und **nie aus dem Internet erreichbar machen**, also keine Portweiterleitung im Router.
- Das Netz der Steuerungen getrennt lassen. Zugriff darauf braucht nur der PC.
- Prüft die Firewall verschlüsselte Verbindungen, indem sie sie aufbricht, diese Verbindung davon ausnehmen: Die App lehnt ein fremdes Zertifikat ab.
- Auf den Smartphones Bildschirmsperre und in der App *Beim Öffnen der App bestätigen* einschalten.
- Schreiben und Achsen nur freigeben, solange es gebraucht wird.

## Freigaben

- **Schreiben vom Smartphone erlauben:** Werte in WatchTables und Dashboards setzen, jeweils mit Bestätigung „alt → neu“. Jeder Zugriff steht mit dem Namen des Smartphones im Schreibprotokoll.
- **Je Tool:** In der Liste darunter lässt sich jedes Tool einzeln aus der App nehmen (*In der App*) oder auf reine Ansicht stellen (*Schreiben*).
- **Achsen vom Smartphone bewegen:** Steuertafel des MotionPilot in der App. Zuerst die zweite Taste halten (Leiser-Taste oder Feld am gegenüberliegenden Rand, wählbar auf der Seite *Verbindung* der App), **dann** den Bewegungsknopf; wer eine der beiden loslässt, hält die Achse an. *Tippen* geht mit einem Regler: Mitte = Stillstand, je weiter gezogen, desto schneller, Loslassen hält an. *Stopp* liegt groß auf der Seite Achsen und im Menü; wer die Seite verlässt, gibt die Steuertafel ab. Die Geschwindigkeit ist begrenzt (*Höchste Geschwindigkeit vom Smartphone*, Vorgabe 10 % der Höchstgeschwindigkeit der Achse). Geschwindigkeit, Beschleunigung, Verzögerung und Ruck stellst du in der Karte *Dynamik* wahlweise mit *Slider* oder *Eingabe* ein; die Änderungen gelten nur am Smartphone, Verzögerung und Ruck nie kleiner als am PC. Endlos ist vom Smartphone gesperrt. Die Freigabe ist zuerst aus; einmal eingeschaltet, bleibt sie es auch nach einem Neustart der Companion.

## In der App

- **Leiste unten:** Links die Werkzeuge des offenen Tools, in der Mitte Suche, Filter oder Nachricht, rechts das Menü. Knopf gedrückt halten zeigt seinen Namen; ist wenig Platz, öffnet die Lupe das Eingabefeld.
- **Warnung vor dem Schreiben:** Darf ein Tool schreiben, bestätigst du bei jedem Öffnen eine Warnung. Schreiben lässt sich hier in der Companion jederzeit abschalten.
- **Schwebendes Dashboard:** *Schweben* im Dashboard legt es als verschiebbares Widget über die anderen Seiten der App; verkleinert ist es eine runde Blase.
- **Dashboard auf dem Homescreen:** In Android ein Widget *PLC# Dashboard* ablegen und das Dashboard wählen. Es zeigt die Werte, solange das Smartphone entsperrt ist und die Companion erreicht, sonst *Keine Verbindung zu PLC#*. Antippen öffnet das Dashboard in der App. Für jedes Dashboard gilt zuerst *Nur Anzeige*; schaltest du das in der Auswahl aus und bestätigst den Warnhinweis durch Schieben, schreiben Knöpfe und Schalter beim Antippen sofort in die Steuerung. Ein Taster wird dabei kurz auf TRUE gesetzt; zum Halten öffne das Dashboard in der App. Eingabefelder und Auswahlen fragen nach dem Wert. Hast du 2 Minuten nichts bedient, kommt der Warnhinweis vor dem nächsten Schreiben erneut, auch bei Dashboards in der App. Ist eine Sperre der App eingeschaltet, fragt sie zusätzlich nach Fingerabdruck, Gesicht oder Bildschirmsperre. Ist *Beim Öffnen der App bestätigen* eingeschaltet, bleibt das Widget ohne Verbindung, bis du darunter *Dashboards auf dem Homescreen trotzdem anzeigen* einschaltest.
- **Projekte:** Zuletzt benutzte Projektmappen von TwinCAT und TIA Portal vom Smartphone aus öffnen und mit laufenden TIA-Instanzen verbinden. Die Freigabe in TIA Portal bestätigst du am PC.
- **QuickSearch und Code:** Im ganzen Projekt suchen, ein Treffer öffnet den Baustein an der Zeile, auf Wunsch mit Online-Werten direkt hinter den Variablen. Die Zeilen stehen wie im Editor, *Zeilenumbruch* in der Leiste bricht lange Zeilen um. Enthält der Baustein Schrittketten, zeigt *Schrittkette* den aktiven Schritt und die Zeiten.
- **Performance-Analysis:** Engpass, Takte und Schritte einer Messung ansehen, starten und zurücksetzen. Gemessen wird am PC, auch wenn das Smartphone außer Reichweite ist.
- **TCP/IP-Chat:** Mit Scannern, Druckern und anderen Geräten sprechen, die der PC erreicht, mit Steuerzeichen und HEX.
- **Messenger:** Meldungen aus der Steuerung, auch bei gesperrtem Smartphone, mit eigenem Ton je Meldung. Alarme klingen wie ein Wecker, bis du sie wegschiebst. Meldungen und Ordner anlegen, bearbeiten, duplizieren und löschen.
- **TIA Hardware:** Geräte des TIA-Projekts oder eines PROFINET-Scans als Liste oder Netzgrafik, mit Erreichbarkeit, Ports und Baugruppen. *Blinken* zeigt dir das Gerät im Schaltschrank.
- **EtherCAT-Diagnose:** Topologie mit Zuständen, Links und CRC-Zählern je Port; *Auffällig* zeigt nur, was nicht in Ordnung ist. *Blinken* geht im Konfig-Modus und braucht die Schreibfreigabe.
- **Diagnose-Leser:** Diagnosepuffer und Meldungen der Steuerung mit Suche und Langtext, Neues seit dem letzten Lesen ist markiert. *Ins Protokoll* übernimmt Einträge in das offene Abnahmeprotokoll. Kennwort und Zertifikat müssen am PC schon gespeichert sein.
- **Scope:** *Neu* öffnet am PC ein MiniScope, die Variablen wählst du am Smartphone. Verlässt du das MiniScope in der App, stoppt es; beim nächsten Öffnen läuft es weiter. Aufnahmen stehen unter ihrem Scope, der Knopf mit ihrer Anzahl klappt sie auf und zu. XY-Scopes erscheinen als Figur, die Zeitleiste wählt den Zeitraum.
- **Abnahmeprotokolle:** Die Startseite zeigt Ordner, Protokolle und Checklisten als Baum mit dem Stand der Prüfpunkte. Checkliste antippen und Prüfpunkte an der Anlage abnehmen: *OK*, *Nicht bestanden* oder unter *Weitere* mit Mängeln, Nachprüfen und N/A, dazu Kommentare und Notizen. Gruppen zeigen den Stand aller Punkte darunter. Punkte mit SPS-Variablen *Online* stellen: Kreise werden grün, wenn ein Kriterium erfüllt ist; dann Ist-Zustand bestätigen, Aktion ausführen, Soll-Zustand bestätigen. Abnahmeläufe über eine Dauer starten und verfolgen; gemessen wird in der Companion, auch ohne Verbindung zur App. Beide Seiten sind immer gleich. Außer Reichweite sammelt das Smartphone Status, Sichtprüfungen und Notizen und reicht sie mit der Zeit der Prüfung nach.
- **Laufende Messungen:** Misst am PC ein Scope oder eine Performance-Analyse, steht das klein unter der Leiste und als *Live* im Menü. Beim Verlassen der App erinnert dich eine Benachrichtigung daran, Antippen öffnet die Messung.
- **Fingerabdruck, Gesicht oder PIN:** Auf der Seite *Verbindung* unter *Sicherheit* für das Öffnen der App und vor dem Schreiben einschaltbar.
- **Sprache und Darstellung:** Ebenfalls auf der Seite *Verbindung*: Deutsch oder Englisch, hell oder dunkel.

> Das Smartphone ist keine Sicherheitsfunktion und ersetzt weder Not-Halt noch Zustimmtaster. Vor jeder Bewegung: Sicht auf die Achse, niemand im Gefahrenbereich, Not-Halt erreichbar.

> Vorgesehen für Entwicklung, Inbetriebnahme und Diagnose durch Fachkräfte, nicht für den dauerhaften Einsatz in der Produktion.

> Edition: Basic, der Umfang richtet sich nach den Tools der eigenen Edition · Umgebung: Beckhoff TwinCAT, Siemens TIA
