<!-- eula-version: 1.1 -->
# End User License Agreement (EULA) for PLC#

Version 1.1 · 27 December 2026

Please read this agreement in full. By confirming it in the setup or in the program you accept all of its terms. If you do not agree, you must not use PLC#.

## 1. Parties and scope

1.1 This agreement governs the use of the software “PLC#” (PlcSharp) between the licensor and you as the user (“licensee”). If you act for a company, that company is the licensee; you confirm that you are authorized to accept on its behalf.

Licensor: **the provider of PLC# as stated in the legal notice at https://plcsharp.dev/impressum.html (name and address)**
Contact: support@plcsharp.dev

1.2 “Software” covers all editions and components of PLC#, in particular the extension for Visual Studio and the TwinCAT XAE Shell, the desktop application “PLC# Companion”, the app “PLC# Remote”, the setup, the helper programs for TIA Portal Openness, included PLC blocks, templates and checklists, the documentation, as well as updates and future variants.

1.3 The software is intended for businesses within the meaning of section 14 of the German Civil Code (BGB), i.e. persons and companies using it for their commercial or independent professional activity. If you are a consumer, the statutory provisions apply to defects and updates instead of clauses 6 and 9.1. Your other mandatory statutory rights remain unaffected.

1.4 Licenses are purchased through a payment service provider (currently Dodo Payments) acting as seller or merchant. Its terms apply to purchase, payment, invoicing and withdrawal. This agreement applies to the use of the software. It does not restrict any rights you have against the seller.

## 2. License

2.1 The licensor grants you a simple, non-exclusive, non-transferable and non-sublicensable right to use the software within the purchased edition (e.g. Basic, Pro, Ultimate), the agreed term and the number of activated devices. A license is valid for one user. A company may permanently reassign its license to another employee, e.g. if the previous user leaves or changes tasks; the previous user may then no longer use it. You may also use the software to work on your customers' projects.

2.2 The trial version may only be used for evaluation during the period and within the limits shown in the program. Afterwards only the functions released without a license remain usable.

2.3 A license is activated per device. You may activate the license on as many devices as the purchased edition provides. An activation cannot be released in the program itself; when changing devices or users, the licensor helps via the e-mail address given above.

2.4 Results you create with the software (e.g. edited program code, reports, exports) belong to you or your client. The licensor acquires no rights to them. Included PLC blocks and templates that you insert into a project with the software may be used, adapted and passed on permanently as part of that project, even after the license has ended.

2.5 The software regularly checks a license over the internet. Without this check the license currently remains usable for 30 days, or for 90 days after an offline activation. After that, only the functions released without a license are available until the next check or the next offline activation.

## 3. Restrictions

Unless expressly permitted by law (in particular sections 69d and 69e of the German Copyright Act, UrhG), you may not:

- decompile or disassemble the software or otherwise attempt to derive its source code,
- circumvent, modify or disable the license check, the activation or technical protection measures,
- pass on license keys (except when changing users under clause 2.1), publish them or activate more devices than purchased,
- rent or lend the software or provide it to third parties as a service,
- remove or alter copyright notices, trademarks or notices of the licensor.

## 4. Customer projects and data

4.1 PLC# works with projects that frequently do not belong to you but to your customers or clients (e.g. TwinCAT and TIA Portal projects, program code, variable lists, controller data). PLC# processes this data **locally on your devices**. The licensor does not upload, store or analyze the contents of your projects. They are only sent elsewhere if you set up or use a function listed in clause 4.2 for this purpose.

4.2 The software establishes the following connections:

- **License:** When a license is activated, checked or released, the license key, an irreversible identifier derived from the device hardware, the device name (computer name, so you can tell your devices apart in the customer portal) and the product identifier are transmitted to the license service of the payment service provider.
- **Updates:** At most once a day GitHub is queried for a new version. No license, device or project data is transmitted. The check can be switched off in the settings. Updates are also downloaded from GitHub.
- **Feedback, crash reports and links:** Only when you trigger it, PLC# opens your browser or e-mail program. You decide what you send there.
- **Controllers, devices and engineering tools** (e.g. ADS, OPC UA, TIA Portal Openness): only at your request and only to the targets you choose.
- **App “PLC# Remote”:** It only connects to PLC# Companion on your PC, directly via Wi-Fi or Bluetooth and encrypted.
- **AI chat and AI assistance (optional):** With a local model the data stays on your device. If you choose a cloud provider and enter your API key, your input, attachments and the data requested by the AI (e.g. program code, variables, values) go directly to that provider. Its terms apply.
- **Addresses you enter yourself:** web pages and cameras in dashboards, and servers to which the Messenger sends messages.

Details are in the privacy policy at https://plcsharp.dev/privacy.en.html.

4.3 The software creates local caches, exports, backups and settings (e.g. in the user profile under “PlcSharp”). You are responsible for adequately protecting your device and this data, and for using your customers' data only as permitted by your contracts and non-disclosure agreements with them. This applies in particular before you have customer data sent to a cloud provider or to a server of your own.

## 5. Use on machines and plants

5.1 PLC# is an engineering aid. It does not replace the professional review by qualified personnel or the required tests and acceptance procedures.

5.2 Every change made with PLC# to programs, projects, configurations or controllers (e.g. editing, formatting, renumbering, cleaning, importing into TIA Portal, compiling, restoring backups, writing values) must be **checked and tested by you** before it is used on a real machine or plant. This also applies to answers and suggestions of the AI: they may be wrong or incomplete.

5.3 Some functions act **directly on the controller or the plant**, e.g. writing values, moving axes (MotionPilot), restoring backups, assigning device names and IP addresses, also via the app. You may only use them if you are authorized and professionally qualified to do so and nobody is endangered. You may only move axes if the travel range is clear, nobody is in the danger zone and the emergency stop is within reach, and with the app only while you can see the axis. PLC# and the app replace neither an emergency stop nor an enabling switch.

5.4 The software is not intended for developing, testing or operating safety functions (e.g. emergency stop, guard door monitoring, safety-related controllers). The person responsible under the applicable regulations (e.g. Machinery Directive or Machinery Regulation, EN ISO 13849, IEC 62061) remains responsible for the safety of the machine.

5.5 Online values, recordings and messages (e.g. from the Messenger) may arrive late, incompletely or not at all. They do not replace an alarm or monitoring system.

5.6 Create your own backups before changing projects and controllers.

## 6. Defects

6.1 The functions and requirements of the software and the versions of other programs it works with are set out in the product description at https://plcsharp.dev at the time of purchase and in the included documentation. A defect exists if the software deviates from these and its use is impaired as a result.

6.2 Malfunctions whose cause lies outside the software are not defects of the software, e.g. in other programs and versions of them not listed as supported, in controllers, the operating system or the network, in third-party services, in changes to the software not made by the licensor, or in use contrary to the documentation.

6.3 You can use the trial version to check whether the software is suitable for your project or plant. The licensor only gives a guarantee if it expressly promises one as such.

6.4 For paid licenses the licensor remedies defects during the term within a reasonable time, usually by an update. Until then it may offer you a reasonable workaround. Please report defects soon, and described precisely enough to be reproduced, to the e-mail address given above. Your statutory rights, in particular to reduce the fee and to terminate, remain unaffected; clause 7 applies to damages.

6.5 For defects that already existed when the agreement was concluded, the licensor only pays damages if it is at fault; strict liability under section 536a (1) BGB is excluded to this extent. Clause 7.1 remains unaffected.

6.6 For free use (trial version, free functions) there is no entitlement to have defects remedied. Clause 7.6 applies to damage.

## 7. Liability

7.1 The licensor is liable without limitation for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act, within the scope of a guarantee given and for fraudulently concealed defects.

7.2 In all other cases of slight negligence the licensor is only liable for the breach of essential contractual obligations, i.e. obligations whose fulfilment makes the proper performance of the agreement possible in the first place and on whose compliance you may regularly rely. Liability is then limited to the damage typical for the contract and foreseeable at the time of conclusion.

7.3 Any further liability for slight negligence is excluded.

7.4 If data is lost in the cases of clause 7.2, the licensor only compensates the effort that would also have been required for recovery if regular and adequate backups had been made.

7.5 If you contributed to a damage, for example by omitting the checks, protective measures or backups required by clause 5, this may reduce or exclude your claims under the statutory rules on contributory negligence (section 254 BGB).

7.6 For free use the licensor is only liable in the cases of clause 7.1.

7.7 These provisions also apply for the benefit of the licensor's employees, representatives and vicarious agents.

## 8. Third-party software and trademarks

8.1 PLC# works together with programs and services of other manufacturers, such as Visual Studio (Microsoft), TwinCAT (Beckhoff Automation), TIA Portal with TIA Portal Openness (Siemens) and the AI providers you choose. Using them requires your own valid licenses or accounts; the terms of the respective manufacturer apply. PLC# is not affiliated with, endorsed or reviewed by these manufacturers.

8.2 Product and company names mentioned (e.g. Microsoft, Visual Studio, Beckhoff, TwinCAT, EtherCAT, Siemens, SIMATIC, TIA Portal, EPLAN) are trademarks of their respective owners and are only used to describe interoperability.

8.3 The software contains third-party components, including open-source libraries. Their own license terms take precedence for these components, even where they differ from this agreement. They are listed in the included file THIRD-PARTY-NOTICES.txt.

## 9. Updates and changes to this agreement

9.1 There is no entitlement to new functions or to support of future versions of other programs unless expressly promised at purchase. This does not affect the remedy of defects under clause 6.

9.2 If this agreement changes, the software shows the new version. It only applies once you accept it. If you do not agree, you may continue to use the version installed until then under the previous terms, but you may no longer install updates to which the new version applies. Your rights in case of defects remain unaffected.

## 10. Term and termination

10.1 The right of use applies for the term agreed at purchase. Renewal and cancellation of a subscription are governed by the terms agreed at purchase; you can cancel in the customer portal of the payment service provider.

10.2 After the end of the term only the functions released without a license remain usable. This agreement continues to apply to them.

10.3 The right of both parties to terminate for good cause remains unaffected. In particular, the licensor may terminate if you materially breach clause 3 and do not remedy the breach within a reasonable time despite a warning; no warning is needed where the law does not require one. After such a termination you must stop using the software and remove it from your devices.

10.4 Results you created with the software and PLC blocks and templates inserted into your projects (clause 2.4) remain unaffected by the end of the right of use.

## 11. Final provisions

11.1 The law of the Federal Republic of Germany applies, excluding the UN Convention on Contracts for the International Sale of Goods (CISG). If you are a consumer, the protection of mandatory provisions of the country in which you have your habitual residence remains unaffected.

11.2 If the licensee is a merchant, a legal entity under public law or a special fund under public law, the place of jurisdiction is the licensor's registered office.

11.3 Should individual provisions of this agreement be or become invalid, the remainder of the agreement remains valid. The statutory provision replaces the invalid one.

11.4 This agreement is available in German and English. In case of discrepancies the German version prevails.
