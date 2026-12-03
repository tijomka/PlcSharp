<!-- Entwurf für Release 1.1.0 (docs/specs/GitHubLanding.md): wird nur mit sync-public.ps1 -UsePublicReadme veröffentlicht. -->
<div align="center">

<img src="assets/banner.png" alt="PLC# – C#-Komfort für die SPS-Programmierung" width="100%">

### Ein Werkzeugkasten, sie alle zu knechten – TwinCAT 3 und TIA Portal, in der IDE, die du schon nutzt.

[![Neuestes Release](https://img.shields.io/github/v/release/tijomka/PlcSharp?label=release&color=56748F)](https://github.com/tijomka/PlcSharp/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/tijomka/PlcSharp/total?color=56748F)](https://github.com/tijomka/PlcSharp/releases)
[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/tijomka.PlcSharp?label=VS%20Marketplace&color=56748F)](https://marketplace.visualstudio.com/items?itemName=tijomka.PlcSharp)
[![Lizenz: EULA](https://img.shields.io/badge/Lizenz-EULA-788C9F)](EULA.md)

[English](README.md) · **Deutsch**

</div>

PLC# bringt den Komfort einer modernen C#-Entwicklungsumgebung in die SPS-Programmierung. Jede Zeile in Sekunden finden, Schrittketten übersichtlich halten, ST und SCL formatieren, eigene Snippets wiederverwenden und ein Projekt für die Inbetriebnahme vorbereiten – in **Visual Studio 2022/2026**, der **TwinCAT XAE Shell** oder der eigenständigen **PLC# Companion**.

Entstanden bei einem SPS-Programmierer, der genug davon hatte, durch `CASE nStep OF` mit 140 Schritten zu scrollen, und fand, dass `Strg+F` etwas Unterstützung verdient.

## Warum PLC#

| | |
|---|---|
| 🧩 **Ein Werkzeugkasten, zwei Welten** | Dieselben Tools für Beckhoff TwinCAT 3 und Siemens TIA Portal. Du nutzt nur einen Hersteller? Blende den anderen aus – er nimmt es nicht persönlich. |
| 🖥️ **Dort, wo du schon arbeitest** | Visual Studio 2022 und 2026, TwinCAT XAE Shell und eine eigenständige Companion mit andockbaren Fenstern. Eine Lizenz für alles. |
| 🔒 **Dein Projekt bleibt deins** | Alles läuft lokal. Dein Code verlässt den Rechner nicht; nur Lizenz- und Update-Prüfung gehen ins Netz. PLC# schreibt nie ohne Rückfrage auf eine SPS. |
| ⚡ **Mit einem Klick bereit** | Ein Setup für alle Umgebungen, Updates in einem Schritt, 7 Tage kostenlos testen. |

## Tools

<!-- tools:start -->
<!-- Erzeugt von tools/Update-PublicDocs.ps1 aus docs/tools - hier nicht bearbeiten. -->

### Programmieren

| Tool | Was es macht | Steuerungen | Edition | Läuft in |
|---|---|---|---|---|
| [Projektmappen-Explorer](docs/tools/ProjectExplorer.de.md) | Zentrale Projektauswahl der Companion für Beckhoff und Siemens. | Beckhoff · Siemens | alle (frei); Bausteine öffnen ab Pro | Companion |
| [Baustein-Editor](docs/tools/PouEditor.de.md) | Öffnet einen Baustein direkt in der Companion – ohne TwinCAT XAE oder Visual Studio. | Beckhoff · Siemens | Pro | Companion |
| [Deklarationen](docs/tools/DeclarationEditor.de.md) | Zeigt die Variablen des geöffneten Bausteins (POU, Methode, GVL oder DUT) als Tabelle mit Bereichen. | Beckhoff | Pro | VS / XAE, Companion |
| [Querverweise](docs/tools/CrossReference.de.md) | Zeigt, wo eine Variable deklariert, gelesen, geschrieben oder aufgerufen wird – wie die Querverweisliste in TwinCAT, aber ohne XAE. | Beckhoff | Pro (mit dem Baustein-Editor) | Companion |
| [Code-Vergleich](docs/tools/CodeCompare.de.md) | Vergleicht zwei TwinCAT-Projekte Baustein für Baustein – z. B. Stand auf der Baustelle gegen Stand im Büro oder zwei Serienmaschinen. | Beckhoff | Pro | Companion |
| [Case-Of Refresh](docs/tools/CaseOfRefresh.de.md) | Nummeriert die Schritte einer CASE-Schrittkette neu und passt alle Sprünge (`Schritt := 30;`) mit an. | Beckhoff · Siemens | Basic (Hotkey direkt im TIA-Portal: Pro) | VS / XAE, Companion |
| [ST/SCL-Formatter](docs/tools/StFormatter.de.md) | Formatiert ST-Code (TwinCAT) und SCL-Code (TIA Portal) einheitlich. | Beckhoff · Siemens | Pro | VS / XAE, Companion |
| [CodeSnippets](docs/tools/CodeSnippets.de.md) | Eigene Bibliothek wiederverwendbarer ST/SCL-Codeblöcke, sortiert in farbigen Ordnern. | Beckhoff · Siemens | Pro | VS / XAE, Companion |
| [RegionExplorer](docs/tools/RegionExplorer.de.md) | Zeigt die Gliederung des geöffneten SPS-Bausteins als Baum: Regionen, Schrittketten und eigene Regeln. | Beckhoff · Siemens | Basic (Schrittketten und Regeln: Pro) | VS / XAE, Companion |
| [QuickSearch](docs/tools/QuickSearch.de.md) | Volltextsuche über alle Bausteine eines TwinCAT-Projekts – POUs, DUTs, GVLs, Methoden, Aktionen und Properties. | Beckhoff | Pro | VS / XAE, Companion |
| [LineId Cleaner](docs/tools/LineIdCleaner.de.md) | TwinCAT schreibt beim Übersetzen und Online-Ändern `LineIds`-Blöcke in die SPS-Dateien. | Beckhoff | Pro | VS / XAE, Companion |
| [TIA Portal Explorer](docs/tools/TiaExplorer.de.md) | Verbindet sich über TIA Openness mit einem laufenden TIA Portal und zeigt Bausteine, PLC-Datentypen und Variablen. | Siemens | Ultimate | VS / XAE |
| [TIA Text Transform](docs/tools/TextTransform.de.md) | Tastenkürzel direkt im SCL-Editor von TIA Portal – ohne Openness. | Siemens | Basic | Companion |
| [SCL-Prüfung](docs/tools/SclLinter.de.md) | Prüft SCL-Quellen lokal auf Strukturfehler, bevor sie in TIA Portal importiert werden – ohne TIA und in Millisekunden. | Siemens | Ultimate | VS / XAE, Companion |

### Inbetriebnahme

| Tool | Was es macht | Steuerungen | Edition | Läuft in |
|---|---|---|---|---|
| [IBN-Protokoll](docs/tools/CommissioningReport.de.md) | Maschinenakte für Inbetriebnahme und Abnahme (FAT/SAT): Kopfdaten der Maschine, Checklisten aus Vorlagen und Notizen an einer Stelle. | Beckhoff · Siemens | Ultimate | Companion |
| [IO-Resolver](docs/tools/IoResolver.de.md) | Zeigt zu jeder Variable mit AT-Adresse, an welcher Klemme und welchem Kanal sie hängt. | Beckhoff | Pro | VS / XAE, Companion |
| [Machine Backup](docs/tools/MachineBackup.de.md) | Sichert den Stand einer TwinCAT-Steuerung mit einem Klick. | Beckhoff | Ultimate | Companion |
| [Persistent-Snapshot](docs/tools/PersistentSnapshot.de.md) | Liest alle persistenten Variablen einer TwinCAT-Steuerung mit ihren Aktualwerten, speichert sie als CSV-Datei und vergleicht eine solche Datei mit der Steuerung, bevor Werte zurückgeschrieben werden. | Beckhoff | Ultimate | VS / XAE, Companion |
| [TIA Hardware](docs/tools/TiaHardware.de.md) | Zeigt alle Geräte und Baugruppen des verbundenen TIA-Projekts als kompakte Tabelle. | Siemens | Ultimate | VS / XAE, Companion |

### Diagnose

| Tool | Was es macht | Steuerungen | Edition | Läuft in |
|---|---|---|---|---|
| [StepChain-Diagnose](docs/tools/StepChainViewer.de.md) | Prüft und zeigt die Schrittketten (`CASE … OF` mit Schrittnummern) eines Bausteins als Baum. | Beckhoff · Siemens | Pro | VS / XAE, Companion |
| [ADS Route Doctor](docs/tools/RouteDoctor.de.md) | Findet heraus, warum eine ADS-Verbindung zu einer TwinCAT-Steuerung nicht klappt – Schritt für Schritt, mit Lösungsvorschlag in Klartext. | Beckhoff | Basic | Companion |
| [Target Inspector](docs/tools/TargetInspector.de.md) | Liest ein TwinCAT-Zielsystem per ADS aus. | Beckhoff | Pro | Companion |
| [EtherCAT-Diagnose](docs/tools/EtherCatDiagnostics.de.md) | Zeigt den EtherCAT-Strang des TwinCAT-Projekts als Grafik. | Beckhoff | Ultimate | VS / XAE, Companion |
| [MiniScope](docs/tools/MiniScope.de.md) | Ein kleines Fenster, das immer im Vordergrund bleibt. | Beckhoff · Siemens | Ultimate | VS / XAE, Companion |
<!-- tools:end -->

Dir fehlt ein Tool? Ideen und Pläne sammeln wir in [Discussions → Ideas](https://github.com/tijomka/PlcSharp/discussions/categories/ideas). Die besten beginnen meist mit „Warum kann TwinCAT nicht einfach …“.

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
| Preis pro Jahr (netto) | **39 €** | **79 €** | **99 €** |
| Geräte | 2 | 3 | 4 |
| Tools | Basic-Tools | Alles aus Basic, dazu die Pro-Tools | Alles aus Pro, dazu die Ultimate-Tools |

Die Edition jedes Tools steht in der Tabelle oben. PLC# 7 Tage kostenlos testen – in der Testversion ist jedes Tool pro Tag begrenzt nutzbar. Abos lassen sich jederzeit im Kundenportal kündigen. Zahlung, Rechnung und Umsatzsteuer übernimmt [Dodo Payments](https://dodopayments.com) als Händler (Merchant of Record).

<div align="center">

[![PLC# kaufen](https://img.shields.io/badge/Kaufen-PLC%23%20Lizenz-56748F?style=for-the-badge)](https://tijomka.github.io/PlcSharp/#pricing)

</div>

## Hilfe und Feedback

- 💡 **Ideen und Fragen:** [Discussions](https://github.com/tijomka/PlcSharp/discussions)
- 🐞 **Fehler:** [Issues](https://github.com/tijomka/PlcSharp/issues/new/choose) – oder *PLC# → Feedback* in Visual Studio und der Companion
- ✉️ **Lizenz und Kauf:** *PLC# → Feedback → Kontakt* in der App
- 📄 [Änderungen](CHANGELOG.md) · [Endbenutzer-Lizenzvertrag](EULA.md) ([English](EULA.en.md)) · [Datenschutz](PRIVACY.md) · [Impressum](IMPRESSUM.md)

---

<sub>TwinCAT ist eine Marke der Beckhoff Automation GmbH & Co. KG, TIA Portal eine Marke der Siemens AG. PLC# ist ein unabhängiges Produkt und steht in keiner Verbindung zu Beckhoff oder Siemens. Bei der Entwicklung kam keine SPS zu Schaden – bitte jede Änderung testen, bevor sie an eine echte Maschine geht.</sub>
