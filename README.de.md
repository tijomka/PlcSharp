<!-- Entwurf für Release 1.1.0 (docs/specs/GitHubLanding.md): wird nur mit sync-public.ps1 -UsePublicReadme veröffentlicht. -->
<div align="center">

<img src="assets/banner.png" alt="PLC# – C#-Komfort für die SPS-Programmierung" width="100%">

## One toolset to rule them all

**Engineering, Inbetriebnahme, Diagnose und Instandhaltung für Siemens TIA Portal und Beckhoff TwinCAT 3.**

[![Neuestes Release](https://img.shields.io/github/v/release/tijomka/PlcSharp?label=release&color=56748F)](https://github.com/tijomka/PlcSharp/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/tijomka/PlcSharp/total?color=56748F)](https://github.com/tijomka/PlcSharp/releases)
[![Lizenz: EULA](https://img.shields.io/badge/Lizenz-EULA-788C9F)](EULA.md)

`TIA Portal + TwinCAT 3` · `Alle Tools offline` · `Nativ und schnell`

[English](README.md) · **Deutsch**

</div>

Der Booster für jeden Workflow und für Standardisierung. Die Tools arbeiten mit dem **TIA Portal**, lassen sich direkt in **Visual Studio 2022/2026** und die **TwinCAT XAE Shell** integrieren oder stehen als eigenständige **PLC# Companion**-App zur Verfügung.

## Warum PLC#

| | |
|---|---|
| 🧩 **Eine Lizenz, alle Plattformen** | Dieselben Tools für TIA Portal und TwinCAT 3 – in der Engineering-Umgebung oder komplett offline auf einem IPC deiner Anlage. Eine Lizenz pro Nutzer für bis zu zwei Geräte, Offline-Aktivierung möglich. |
| ⏱️ **Routine in Sekunden erledigt** | Präzise Code-Operationen, Inbetriebnahme und Diagnose der Anlage, Dokumentation – mit wenigen Klicks. |
| 🩺 **Diagnose direkt an der Anlage** | Instant-PROFINET-Scan, EtherCAT-Stränge, ADS-Routen, Zielsysteme, Schrittketten und Live-Signale direkt an der Steuerung prüfen – ohne das Engineering-Projekt zu öffnen. |
| 🛠️ **Auch für die Instandhaltung** | Dashboards für jede Art von Anlage bauen und als Widget auf dem Desktop oder dem Android-Homescreen behalten. Der PLC# Messenger meldet Störungen auf dem Smartphone, kritische als Alarm zum Quittieren. |
| 📁 **Alles zur Anlage an einem Ort** | Eine PLC#-Projektmappe enthält SPS-Verbindungen, Beobachtungstabellen, Achsen, Meldungen, Dashboards und Scopes – als eine Datei zum Weitergeben oder als Ordner für Git. |
| 📴 **Läuft offline** | Einmal aktivieren, danach ohne Internet arbeiten – kein Account nötig, Offline-Aktivierung möglich. |
| 🧠 **AI-Chat** | Steuert selbstständig alle Tools und Analysen, mit Zugriff auf SPS-Code und Aktualwerte. Mit deinem eigenen KI-Konto oder einem lokalen Modell (Ollama, LM Studio); geschrieben wird nur nach deiner Bestätigung. |
| 🔒 **Dein Projekt bleibt deins** | Alles läuft lokal und bleibt auch in großen Projekten schnell. Nur Lizenz- und Update-Prüfung gehen ins Netz (und der AI-Chat mit einem Cloud-Anbieter). PLC# schreibt nur auf deine Eingabe in eine SPS. |

## Tools

Jeder Name führt zu einer kurzen Anleitung.

<!-- tools:start -->
<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

### Programmieren

| Tool | Was es macht | TwinCAT | TIA | VS / XAE | Companion | Edition |
|---|---|:---:|:---:|:---:|:---:|:---:|
| [**Aktionshistorie**](docs/tools/ActionHistory.de.md) | Eingaben in jedem Tool-Fenster schrittweise zurücknehmen und wiederholen – mit Strg+Z, Strg+Y oder per Klick in die Liste. SPS-Werte werden dabei nie geschrieben. | ✔ | ✔ | ✔ | ✔ | Frei* |
| [**Baustein-Editor**](docs/tools/PouEditor.de.md) | Schneller Editor zum Programmieren und Beobachten – in der Companion auch ohne Entwicklungsumgebung (TIA Portal, TwinCAT XAE, Visual Studio). | ✔ | ✔ | ✔ | ✔ | Pro |
| [**Bibliotheks-Inventar**](docs/tools/LibraryInventory.de.md) | Welche Bibliotheken die TwinCAT-SPS-Projekte in welcher Version verwenden – mit Abgleich über Projekte und mit dem lokalen Repository. | ✔ |  | ✔ | ✔ | Pro |
| [**Case-Of Refresh**](docs/tools/CaseOfRefresh.de.md) | CASE-Schrittkette per Tastenkürzel neu nummerieren – alle Sprünge ziehen automatisch mit. | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**Code-Vergleich**](docs/tools/CodeCompare.de.md) | Detaillierter Vergleich kompletter Projekte mit übersichtlicher Darstellung der Unterschiede. | ✔ |  | ✔ | ✔ | Pro |
| [**CodeSnippets**](docs/tools/CodeSnippets.de.md) | Eigene Bibliothek wiederverwendbarer Codeblöcke für SCL (ST), FUP (FBD) und KOP (LD) – einfügen per Drag & Drop, Kopieren oder Tastenkürzel. | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**Deklarationen**](docs/tools/DeclarationEditor.de.md) | Variablen von Baustein, GVL oder DUT als übersichtliche Tabelle bearbeiten statt im Text zu scrollen. | ✔ |  | ✔ | ✔ | Pro |
| [**Doku erstellen**](docs/tools/BlockDoc.de.md) | Lesbare Doku von Bausteinen aus dem Code erzeugen: Schnittstellentabellen, Regionen, Schrittketten und Aufrufe, als Markdown oder HTML. | ✔ | ✔ | ✔ | ✔ | Pro |
| [**LineId Cleaner**](docs/tools/LineIdCleaner.de.md) | Entfernt die LineIds-Blöcke, die TwinCAT bei jedem Übersetzen schreibt – Git-Diffs zeigen nur echte Änderungen. | ✔ |  | ✔ | ✔ | Pro |
| [**Projektmappen-Explorer**](docs/tools/ProjectExplorer.de.md) | Eine Projektmappe mit SPS-Verbindungen, Beobachtungstabellen, Achsen, Meldungen, Projekten und Geräten – alles in einem Baum. | ✔ | ✔ |  | ✔ | Frei* |
| [**Querverweise**](docs/tools/CrossReference.de.md) | Sehen, wo eine Variable deklariert, gelesen, geschrieben oder aufgerufen wird – in der Companion auch ohne XAE. | ✔ | ✔ |  | ✔ | Pro* |
| [**QuickCommand**](docs/tools/TextTransform.de.md) | Tastenkürzel im SCL-Editor des TIA Portals, in VS und XAE: Schrittketten nummerieren, Snippets ablegen, MiniScope öffnen, Code formatieren. |  | ✔ | ✔ | ✔ | Basic |
| [**QuickSearch**](docs/tools/QuickSearch.de.md) | Jeden Text in einem TwinCAT- oder TIA-Projekt schon beim Tippen finden und direkt zur Zeile springen. | ✔ |  | ✔ | ✔ | Pro |
| [**RegionExplorer**](docs/tools/RegionExplorer.de.md) | Gliederung des offenen Bausteins mit benutzerdefinierten Regionen und Schrittketten – ein Klick springt zur Zeile. Für alle Bausteine und Sprachen: ST, C#, XML … | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**ST/SCL-Formatter**](docs/tools/StFormatter.de.md) | Formatiert ST und SCL einheitlich per Tastenkürzel – Einrückung, Abstände, Schreibweise, ausgerichtete Deklarationen. | ✔ | ✔ | ✔ | ✔ | Pro |
| [**TIA Portal Explorer**](docs/tools/TiaExplorer.de.md) | Bausteine, Datentypen und Variablen eines laufenden TIA Portals durchsuchen und SCL im schnellen Editor bearbeiten. |  | ✔ | ✔ |  | Ultimate |

### Inbetriebnahme

| Tool | Was es macht | TwinCAT | TIA | VS / XAE | Companion | Edition |
|---|---|:---:|:---:|:---:|:---:|:---:|
| [**Abnahmeprotokolle**](docs/tools/CommissioningReport.de.md) | Checklisten für FAT/SAT, deren Kriterien sich mit SPS-Variablen selbst prüfen – und der PDF-Bericht für den Kunden mit einem Klick. | ✔ | ✔ | ✔ | ✔ | Ultimate |
| [**AI-Chat**](docs/tools/AiChat.de.md) | Chat mit dem eigenen KI-Konto, das PLC# steuert: Variablen suchen, Werte lesen, Signale aufzeichnen, Dashboards anlegen, Diagnosedaten auswerten; mit lokalem Modell komplett offline, Claude Code einfach über den MCP-Server. | ✔ | ✔ | ✔ | ✔ | Frei* |
| [**IO-Resolver**](docs/tools/IoResolver.de.md) | Zeigt, an welcher Klemme und welchem Kanal jede AT-Variable hängt – auch über Byte-Arrays – und findet doppelte und fehlende Verknüpfungen. Variablen einfach verknüpfen, auch per Byte-Adresse. | ✔ |  | ✔ | ✔ | Pro |
| [**Machine Backup**](docs/tools/MachineBackup.de.md) | Bootordner einer TwinCAT-Steuerung mit einem Klick samt Prüfsummen sichern und bei Bedarf zurückspielen. | ✔ |  | ✔ | ✔ | Ultimate |
| [**MotionPilot**](docs/tools/MotionPilot.de.md) | Achsen in Betrieb nehmen und analysieren, Siemens-Technologieobjekte über OPC UA und TwinCAT-NC-Achsen über ADS: Status, Online-Konfiguration, drei Scopes mit berechneten Werten und Steuertafel über den Achs-FB. | ✔ | ✔ | ✔ | ✔ | Ultimate |
| [**PLC# Remote-Control**](docs/tools/RemoteControl.de.md) | Bedient die PLC# Companion vom Android-Smartphone: Werte, Dashboards, Scope, Code und Achsen direkt an der Maschine. | ✔ | ✔ | ✔ | ✔ | Basic |
| [**QuickDashboard**](docs/tools/QuickDashboard.de.md) | Mini-HMI: Steuerelemente per Drag & Drop auf eine Fläche legen, mit SPS-Variablen verknüpfen und online bedienen, auch als Widget auf dem Desktop und dem Android-Homescreen. | ✔ | ✔ | ✔ | ✔ | Ultimate* |
| [**QuickSnapshot**](docs/tools/QuickSnapshot.de.md) | Persistente Werte oder gewählte Datenbausteine einer SPS als CSV sichern – und wiederherstellen, mit Vergleich gegen die Aktualwerte. | ✔ | ✔ | ✔ | ✔ | Ultimate |
| [**Schreibprotokoll**](docs/tools/WriteJournal.de.md) | Jeder Wert, den PLC# in eine Steuerung schreibt – mit Zeit, Tool, altem und neuem Wert; der alte Wert lässt sich per Klick wiederherstellen. | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**TCP/IP-Chat**](docs/tools/TcpChat.de.md) | Scanner, Drucker und andere Geräte über TCP oder UDP testen – Nachrichten senden und Antworten sehen wie in einem Chat. Kostenlos mit einer Verbindung. | ✔ | ✔ | ✔ | ✔ | Frei* |
| [**Textlisten**](docs/tools/TextLists.de.md) | Texte zu Nummern einmal pflegen und in mehreren Tools verwenden, zum Beispiel für Fehlernummern im Messenger. | ✔ | ✔ | ✔ | ✔ | Pro |
| [**TIA Hardware**](docs/tools/TiaHardware.de.md) | Alle Geräte und Module eines TIA-Projekts als Tabelle und Topologie. Instant-PROFINET-Scan auch für große Netze – mit LED-Blinken, Ändern von PROFINET-Name und IP-Adresse und direktem Import ins TIA Portal. |  | ✔ | ✔ | ✔ | Frei* |
| [**WatchTable**](docs/tools/WatchTable.de.md) | Beobachtungstabelle mit Aktualwert, Min/Max, Ordnern, Kommentaren und vorbereiteten Werten – für TwinCAT und TIA. | ✔ | ✔ | ✔ | ✔ | Basic |

### Diagnose

| Tool | Was es macht | TwinCAT | TIA | VS / XAE | Companion | Edition |
|---|---|:---:|:---:|:---:|:---:|:---:|
| [**ADS Route Doctor**](docs/tools/RouteDoctor.de.md) | Findet heraus, warum eine ADS-Verbindung scheitert, und nennt die Lösung in klaren Worten. | ✔ |  | ✔ | ✔ | Basic |
| [**Diagnose-Leser**](docs/tools/DiagnosticsReader.de.md) | S7-Diagnosepuffer und Meldungen sowie TwinCAT-Meldungsprotokoll und Alarme lesen – ohne TIA Portal oder XAE. | ✔ | ✔ | ✔ | ✔ | Pro |
| [**EtherCAT-Diagnose**](docs/tools/EtherCatDiagnostics.de.md) | Zeichnet den EtherCAT-Strang mit Live-Zustand, CRC-Fehlern und sporadischen Link-Lost-Zählern je Port – das defekte Kabel oder Gerät ist in Sekunden gefunden. | ✔ |  | ✔ | ✔ | Ultimate |
| [**MiniScope**](docs/tools/MiniScope.de.md) | Beliebige Variablen in ein kleines Fenster im Vordergrund ziehen und live verfolgen – ohne Scope-Projekt. | ✔ | ✔ | ✔ | ✔ | Ultimate |
| [**Performance-Analysis**](docs/tools/PerformanceAnalysis.de.md) | Viele Schrittketten parallel messen: Schrittzeiten, Zykluszeit, Takte pro Minute und der Engpass der Anlage im Funnel-Chart. | ✔ | ✔ | ✔ | ✔ | Ultimate |
| [**PLC# Messenger**](docs/tools/Messenger.de.md) | Meldet sich, sobald in der Steuerung etwas passiert – als Windows-Benachrichtigung, Pop-up oder auf dem Smartphone, auch bei gesperrtem Bildschirm. | ✔ | ✔ | ✔ | ✔ | Pro* |
| [**QuickScope**](docs/tools/QuickScope.de.md) | Hochperformanter Scope für SPS-Signale über ADS oder OPC UA: per Drag & Drop aufzeichnen, mit Trigger, Cursorn und berechneten Werten auswerten. | ✔ | ✔ | ✔ | ✔ | Ultimate |
| [**StepChain-Diagnose**](docs/tools/StepChainViewer.de.md) | Zeigt jede Schrittkette als Baum mit Sprüngen und Bedingungen, meldet tote Schritte und zeigt online den aktiven Schritt mit Zeitmessung. | ✔ | ✔ | ✔ | ✔ | Pro |
| [**Target Inspector**](docs/tools/TargetInspector.de.md) | TwinCAT-Version, Zustand, Bootprojekt und Bibliotheksstände einer Steuerung lesen – ohne Engineering-Projekt. | ✔ |  | ✔ | ✔ | Pro |

<sub>* Weitere Funktionen in einer höheren Edition – siehe Tool-Seite. VS / XAE: Visual Studio 2022/2026 und TwinCAT XAE Shell.</sub>
<!-- tools:end -->

Dir fehlt ein Tool? Ideen und Pläne sammeln wir in [Discussions → Ideas](https://github.com/tijomka/PlcSharp/discussions/categories/ideas).

## Installation

<div align="center">

[![PLC# Setup herunterladen](https://img.shields.io/badge/Download-PLC%23%20Setup-56748F?style=for-the-badge&logo=windows)](https://github.com/tijomka/PlcSharp/releases/latest)

</div>

1. `PlcSharp-Setup-X.Y.Z.exe` aus dem [neuesten Release](https://github.com/tijomka/PlcSharp/releases/latest) herunterladen und starten.
2. Steuerungen und Installationsziele auswählen.
3. Fertig. Updates erscheinen in Visual Studio und der Companion – **Jetzt aktualisieren** installiert sie in allen Umgebungen auf einmal.

Die SHA-256-Prüfsumme steht am Release neben der Datei, die Release-Angaben sind digital signiert. Als Herausgeber ist PLC# bei Windows noch nicht gelistet: Erscheint Windows SmartScreen, *Weitere Informationen* → *Trotzdem ausführen* wählen.

Das Setup enthält alles (Visual Studio, XAE Shell und Companion) und installiert offline.

**Voraussetzungen:** Windows 10/11 (64 Bit) mit .NET Framework 4.7.2 oder neuer. TIA-Tools: TIA Portal V17 bis V20 mit Openness. Erweiterung: Visual Studio 2022/2026 (Community, Professional oder Enterprise) oder TwinCAT 3 XAE Shell (64 Bit).

## Editionen und Preise

| | Basic | Pro | Ultimate |
|---|:---:|:---:|:---:|
| Preis pro Jahr (netto) | **59 €** | **99 €** | **129 €** |
| Geräte | 2 | 2 | 2 |
| Tools | Basic-Tools | Alles aus Basic, dazu die Pro-Tools | Alles aus Pro, dazu die Ultimate-Tools |

Die Edition jedes Tools steht in der Tabelle oben. PLC# 7 Tage kostenlos testen, mit einem Tageslimit je Tool. Abos lassen sich jederzeit im Kundenportal kündigen. Zahlung, Rechnung und Umsatzsteuer übernimmt [Dodo Payments](https://dodopayments.com) als Händler (Merchant of Record).

<div align="center">

[![PLC# kaufen](https://img.shields.io/badge/Kaufen-PLC%23%20Lizenz-56748F?style=for-the-badge)](https://plcsharp.dev/de.html#pricing)

</div>

## Hilfe und Feedback

- 💡 **Ideen und Fragen:** [Discussions](https://github.com/tijomka/PlcSharp/discussions)
- 🐞 **Fehler:** [Issues](https://github.com/tijomka/PlcSharp/issues/new/choose) – oder *PLC# → Feedback* in Visual Studio und der Companion
- ✉️ **Lizenz und Kauf:** *PLC# → Feedback → Kontakt* in der App
- 📄 [Änderungen](CHANGELOG.md) · [Endbenutzer-Lizenzvertrag](EULA.md) ([English](EULA.en.md)) · [Datenschutz](PRIVACY.md) · [Impressum](IMPRESSUM.md)

---

<sub>TwinCAT ist eine Marke der Beckhoff Automation GmbH & Co. KG, TIA Portal eine Marke der Siemens AG. PLC# ist ein unabhängiges Produkt und steht in keiner Verbindung zu Beckhoff oder Siemens. Bitte jede Änderung testen, bevor sie an eine echte Maschine geht.</sub>
