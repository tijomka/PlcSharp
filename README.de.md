<!-- Entwurf für Release 1.1.0 (docs/specs/GitHubLanding.md): wird nur mit sync-public.ps1 -UsePublicReadme veröffentlicht. -->
<div align="center">

<img src="assets/banner.png" alt="PLC# – C#-Komfort für die SPS-Programmierung" width="100%">

## One toolset to rule them all

**Engineering, Inbetriebnahme, Diagnose und Instandhaltung für Beckhoff TwinCAT 3 und Siemens TIA Portal – in deiner IDE, neben dem TIA Portal oder eigenständig.**

[![Neuestes Release](https://img.shields.io/github/v/release/tijomka/PlcSharp?label=release&color=56748F)](https://github.com/tijomka/PlcSharp/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/tijomka/PlcSharp/total?color=56748F)](https://github.com/tijomka/PlcSharp/releases)
[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/tijomka.PlcSharp?label=VS%20Marketplace&color=56748F)](https://marketplace.visualstudio.com/items?itemName=tijomka.PlcSharp)
[![Lizenz: EULA](https://img.shields.io/badge/Lizenz-EULA-788C9F)](EULA.md)

`Offline nach Aktivierung` · `Alle Tools offline` · `Nativ und schnell` · `TwinCAT 3 + TIA Portal`

[English](README.md) · **Deutsch**

</div>

PLC# ist der Booster für deinen SPS-Workflow: Engineering, Inbetriebnahme, Diagnose und Instandhaltung für Beckhoff TwinCAT 3 und Siemens TIA Portal. Es ersetzt deine Engineering-Werkzeuge nicht, es ergänzt, was ihnen fehlt – integriert in **Visual Studio 2022/2026** und die **TwinCAT XAE Shell**, neben dem **TIA Portal** oder eigenständig in der **PLC# Companion**.

## Warum PLC#

| | |
|---|---|
| 🧩 **Drei Wege, ein Toolset** | Integriert in Visual Studio und die TwinCAT XAE Shell, neben dem TIA Portal mit Tastenkürzeln und Kontextmenü oder eigenständig in der Companion auf dem Service-Laptop. Eine Lizenz für alles; den nicht genutzten Hersteller blendest du aus. |
| ⏱️ **Routine in Sekunden erledigt** | Schrittketten neu nummerieren, IO-Verknüpfungen nachverfolgen, Anlagenzustände vergleichen, Bausteine dokumentieren: Was früher einen Nachmittag gefüllt hat, erledigen jetzt ein paar Klicks – und es bleibt mehr Zeit für die Maschine selbst. |
| 🩺 **Diagnose direkt an der Anlage** | EtherCAT-Stränge, ADS-Routen, Zielsysteme, Schrittketten und Live-Signale direkt an der Steuerung prüfen – schnell und ohne erst das komplette Engineering-Projekt zu öffnen. |
| 🛠️ **Auch für die Instandhaltung** | Instandhalter bauen sich eigene Dashboards und Werkzeuge für jede Anlage und behalten sie als Widget auf dem Desktop: die Werte, auf die es ankommt, auf einen Blick. |
| 📴 **Läuft offline** | Einmal aktivieren, danach ohne Internet arbeiten – im Anlagennetz, auf dem Service-Laptop, hinter der Firewall. Jedes Tool läuft offline. Mit Verbindung wird die Lizenz im Hintergrund abgeglichen (spätestens alle 30 Tage). |
| 🧠 **AI-Chat für tiefgehende Arbeit** | Der AI-Chat steuert alle PLC#-Tools und Analysen automatisiert – mit Zugriff auf SPS-Code und Aktualwerte – für tiefgehende Entwicklung und Diagnose. Mit deinem eigenen KI-Konto oder einem lokalen Modell (Ollama, LM Studio), immer im Rahmen deiner Edition; geschrieben wird nur nach deiner Bestätigung. |
| 🔒 **Dein Projekt bleibt deins** | Alles läuft lokal und schnell auf deinem Rechner, auch in großen Projekten. Nur Lizenz- und Update-Prüfung gehen ins Netz (und der AI-Chat, wenn du einen Cloud-Anbieter wählst). PLC# schreibt nie ohne Rückfrage auf eine SPS. |

## Tools

Drei Gruppen, je ein Satz pro Tool – jeder Name führt zu einer kurzen Anleitung.

<!-- tools:start -->
<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

### Programmieren

| Tool | Was es macht | TwinCAT | TIA | VS / XAE | Companion | Edition |
|---|---|:---:|:---:|:---:|:---:|:---:|
| [**Projektmappen-Explorer**](docs/tools/ProjectExplorer.de.md) | Projekt einmal wählen – alle Tools arbeiten damit, ohne erneute Ordnerauswahl. | ✔ | ✔ |  | ✔ | Frei* |
| [**Case-Of Refresh**](docs/tools/CaseOfRefresh.de.md) | CASE-Schrittkette per Tastenkürzel neu nummerieren – alle Sprünge ziehen automatisch mit. | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**CodeSnippets**](docs/tools/CodeSnippets.de.md) | Eigene Bibliothek wiederverwendbarer ST/SCL-Bausteine – einfügen per Drag & Drop, Kopieren oder Tastenkürzel. | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**RegionExplorer**](docs/tools/RegionExplorer.de.md) | Gliederung des offenen Bausteins mit Regionen und Schrittketten – ein Klick springt zur Zeile. | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**QuickCommand**](docs/tools/TextTransform.de.md) | Tastenkürzel im SCL-Editor des TIA Portals: Schrittketten nummerieren, Snippets ablegen – ohne Openness. |  | ✔ |  | ✔ | Basic |
| [**Baustein-Editor**](docs/tools/PouEditor.de.md) | Bausteine auf dem IBN-Laptop lesen und ändern, ohne TwinCAT XAE oder Visual Studio zu starten. | ✔ | ✔ |  | ✔ | Pro |
| [**Deklarationen**](docs/tools/DeclarationEditor.de.md) | Variablen von Baustein, GVL oder DUT als übersichtliche Tabelle bearbeiten statt im Text zu scrollen. | ✔ |  | ✔ | ✔ | Pro |
| [**Querverweise**](docs/tools/CrossReference.de.md) | Sehen, wo eine Variable deklariert, gelesen, geschrieben oder aufgerufen wird – ohne XAE. | ✔ |  |  | ✔ | Pro* |
| [**Code-Vergleich**](docs/tools/CodeCompare.de.md) | Zwei TwinCAT-Projekte Baustein für Baustein vergleichen, z. B. Stand an der Maschine gegen Büro. | ✔ |  |  | ✔ | Pro |
| [**Bibliotheks-Inventar**](docs/tools/LibraryInventory.de.md) | Welche Bibliotheken die TwinCAT-SPS-Projekte in welcher Version verwenden – mit Abgleich über Projekte und mit dem lokalen Repository. | ✔ |  | ✔ | ✔ | Pro |
| [**ST/SCL-Formatter**](docs/tools/StFormatter.de.md) | Formatiert ST und SCL einheitlich per Tastenkürzel – Einrückung, Abstände, Schreibweise, ausgerichtete Deklarationen. | ✔ | ✔ | ✔ | ✔ | Pro |
| [**Doku erstellen**](docs/tools/BlockDoc.de.md) | Lesbare Doku von Bausteinen aus dem Code erzeugen: Schnittstellentabellen, Regionen, Schrittketten und Aufrufe, als Markdown oder HTML. | ✔ | ✔ |  | ✔ | Pro |
| [**QuickSearch**](docs/tools/QuickSearch.de.md) | Jeden Text in einem TwinCAT-Projekt schon beim Tippen finden und direkt zur Zeile springen. | ✔ |  | ✔ | ✔ | Pro |
| [**LineId Cleaner**](docs/tools/LineIdCleaner.de.md) | Entfernt die LineIds-Blöcke, die TwinCAT bei jedem Übersetzen schreibt – Git-Diffs zeigen nur echte Änderungen. | ✔ |  | ✔ | ✔ | Pro |
| [**TIA Portal Explorer**](docs/tools/TiaExplorer.de.md) | Bausteine, Datentypen und Variablen eines laufenden TIA Portals durchsuchen und SCL im schnellen Editor bearbeiten. |  | ✔ | ✔ |  | Ultimate |

### Inbetriebnahme

| Tool | Was es macht | TwinCAT | TIA | VS / XAE | Companion | Edition |
|---|---|:---:|:---:|:---:|:---:|:---:|
| [**AI-Chat**](docs/tools/AiChat.de.md) | Chat mit dem eigenen KI-Konto, das PLC# steuert: Variablen suchen, Werte lesen, Signale aufzeichnen, Dashboards anlegen, Diagnosedaten auswerten; mit lokalem Modell komplett offline, Claude Code über MCP. | ✔ | ✔ | ✔ | ✔ | Frei* |
| [**TIA Hardware**](docs/tools/TiaHardware.de.md) | Alle Geräte und Module eines TIA-Projekts als Tabelle und Topologie, dazu ein PROFINET-Scan gegen das Projekt. |  | ✔ | ✔ | ✔ | Frei* |
| [**WatchTable**](docs/tools/WatchTable.de.md) | Beobachtungstabelle mit Aktualwert, Min/Max, Ordnern, Kommentaren und vorbereiteten Werten – für TwinCAT und TIA. | ✔ | ✔ | ✔ | ✔ | Basic |
| [**Schreibprotokoll**](docs/tools/WriteJournal.de.md) | Jeder Wert, den PLC# in eine Steuerung schreibt – mit Zeit, Tool, altem und neuem Wert; alten Wert per Klick zurückschreiben. | ✔ | ✔ | ✔ | ✔ | Basic* |
| [**IO-Resolver**](docs/tools/IoResolver.de.md) | Zeigt, an welcher Klemme und welchem Kanal jede AT-Variable hängt – auch über Byte-Arrays – und findet doppelte und fehlende Verknüpfungen. | ✔ |  | ✔ | ✔ | Pro |
| [**IBN-Protokoll**](docs/tools/CommissioningReport.de.md) | Maschinendaten, Checklisten und Notizen für FAT/SAT in einer Datei – und der PDF-Bericht für den Kunden mit einem Klick. | ✔ | ✔ |  | ✔ | Ultimate |
| [**QuickDashboard**](docs/tools/QuickDashboard.de.md) | Mini-HMI: Steuerelemente per Drag & Drop auf eine Fläche legen, mit SPS-Variablen verknüpfen und online bedienen. | ✔ | ✔ | ✔ | ✔ | Ultimate* |
| [**Machine Backup**](docs/tools/MachineBackup.de.md) | Bootordner einer TwinCAT-Steuerung mit einem Klick samt Prüfsummen sichern und bei Bedarf zurückspielen. | ✔ |  |  | ✔ | Ultimate |
| [**QuickSnapshot**](docs/tools/QuickSnapshot.de.md) | Persistente Werte oder gewählte Datenbausteine einer SPS als CSV sichern und vor dem Zurückschreiben vergleichen. | ✔ | ✔ | ✔ | ✔ | Ultimate |

### Diagnose

| Tool | Was es macht | TwinCAT | TIA | VS / XAE | Companion | Edition |
|---|---|:---:|:---:|:---:|:---:|:---:|
| [**ADS Route Doctor**](docs/tools/RouteDoctor.de.md) | Findet heraus, warum eine ADS-Verbindung scheitert, und nennt die Lösung in klaren Worten. | ✔ |  |  | ✔ | Basic |
| [**StepChain-Diagnose**](docs/tools/StepChainViewer.de.md) | Zeigt jede Schrittkette als Baum mit Sprüngen und Bedingungen, meldet tote Schritte und zeigt online den aktiven Schritt. | ✔ | ✔ | ✔ | ✔ | Pro |
| [**Target Inspector**](docs/tools/TargetInspector.de.md) | TwinCAT-Version, Zustand, Bootprojekt und Bibliotheksstände einer Steuerung lesen – ohne Engineering-Projekt. | ✔ |  |  | ✔ | Pro |
| [**EtherCAT-Diagnose**](docs/tools/EtherCatDiagnostics.de.md) | Zeichnet den EtherCAT-Strang mit Live-Zustand und CRC-Fehlern je Port – das defekte Kabel ist in Sekunden gefunden. | ✔ |  | ✔ | ✔ | Ultimate |
| [**MiniScope**](docs/tools/MiniScope.de.md) | Ein paar Variablen in ein kleines Fenster ziehen und live verfolgen – ohne Scope-Projekt. | ✔ | ✔ | ✔ | ✔ | Ultimate |
| [**QuickScope**](docs/tools/QuickScope.de.md) | SPS-Signale über ADS oder OPC UA mit Trigger und Cursorn aufzeichnen und auswerten – direkt an der Steuerung. | ✔ | ✔ |  | ✔ | Ultimate |
| [**Performance-Analysis**](docs/tools/PerformanceAnalysis.de.md) | Viele Schrittketten parallel messen: Schrittzeiten, Zykluszeit, Takte pro Minute und der Engpass der Anlage im Funnel-Chart. | ✔ | ✔ | ✔ | ✔ | Ultimate |

<sub>* Weitere Funktionen in einer höheren Edition – siehe Tool-Seite. VS / XAE: Visual Studio 2022/2026 und TwinCAT XAE Shell.</sub>
<!-- tools:end -->

Dir fehlt ein Tool? Ideen und Pläne sammeln wir in [Discussions → Ideas](https://github.com/tijomka/PlcSharp/discussions/categories/ideas).

## Installation

<div align="center">

[![PLC# Setup herunterladen](https://img.shields.io/badge/Download-PLC%23%20Setup-56748F?style=for-the-badge&logo=windows)](https://github.com/tijomka/PlcSharp/releases/latest)

</div>

1. `PlcSharp-Setup-X.Y.Z.exe` aus dem [neuesten Release](https://github.com/tijomka/PlcSharp/releases/latest) herunterladen und starten.
2. Auswählen, wohin PLC# kommt (Visual Studio 2022/2026, TwinCAT XAE Shell, Companion) und welche Steuerungen du nutzt.
3. Fertig. Updates erscheinen in Visual Studio und der Companion – **Jetzt aktualisieren** installiert sie in allen Umgebungen auf einmal.

Das Setup ist noch nicht signiert. Zögert Windows SmartScreen, *Weitere Informationen* → *Trotzdem ausführen* wählen.

**Weitere Wege zur Installation**

| | Für | Hinweis |
|---|---|---|
| [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=tijomka.PlcSharp) | Visual Studio 2022/2026 | *Erweiterungen → Erweiterungen verwalten*, nach „PLC#“ suchen. Updates über Visual Studio. |
| `PlcSharp.vsix` | Visual Studio | Doppelklick installiert. |
| `PlcSharp.XaeShell-X.Y.Z.zip` | TwinCAT XAE Shell | Installationsskript für gesperrte Rechner. |
| `PlcSharp.Companion-X.Y.Z.zip` | Companion | Portabel, ohne Installation. |

Alle Dateien hängen an jedem Release. Das Setup enthält alles und funktioniert auch ohne Internet – praktisch im Anlagennetz.

**Voraussetzungen:** Windows 10/11 (64 Bit), .NET Framework 4.7.2 oder neuer. Visual Studio 2022 oder 2026 (Community, Professional oder Enterprise) und/oder TwinCAT 3 XAE Shell 64 Bit; für die TIA-Tools TIA Portal V20 mit Openness.

## Editionen und Preise

| | Basic | Pro | Ultimate |
|---|:---:|:---:|:---:|
| Preis pro Jahr (netto) | **59 €** | **99 €** | **129 €** |
| Geräte | 2 | 2 | 2 |
| Tools | Basic-Tools | Alles aus Basic, dazu die Pro-Tools | Alles aus Pro, dazu die Ultimate-Tools |

Die Edition jedes Tools steht in der Tabelle oben. PLC# 7 Tage kostenlos testen – in der Testversion ist jedes Tool pro Tag begrenzt nutzbar. Abos lassen sich jederzeit im Kundenportal kündigen. Zahlung, Rechnung und Umsatzsteuer übernimmt [Dodo Payments](https://dodopayments.com) als Händler (Merchant of Record).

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
