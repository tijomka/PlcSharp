# Privacy policy for PLC#

As of 27 December 2026. The [German version](PRIVACY.md) prevails in case of differences.

## 1. Controller

The controller is the provider of PLC#; name and address are given in the **legal notice at https://plcsharp.dev/impressum.html**.
E-mail: support@plcsharp.dev

We have not appointed a data protection officer; we are not required to.

## 2. In short

PLC# works locally. Your projects, programs, variables and controller data stay on your own devices and are not uploaded, stored or analysed by us. There is no telemetry, no usage statistics and no advertising trackers. PLC# only goes online for the license and the update check – and beyond that only if you set it up yourself: in the optional AI Chat with a cloud provider (section 6), in dashboards with an embedded web page and when the Messenger sends messages to a web service (both section 9).

## 3. License (activation, check)

When you activate a license and during the periodic check (at most once a day), PLC# sends the following to the Dodo Payments license service:

- the license key,
- a non-reversible device ID derived from the hardware,
- the device name (computer name) together with a short form of that ID, so you can tell your activated devices apart in the customer portal,
- the product ID of the edition,
- your IP address, for technical reasons.

The purpose is to check whether the license is valid and how many devices are activated. Legal basis: Art. 6(1)(b) GDPR (performance of a contract). The trial works offline; its state is only stored locally in the registry.

## 4. Purchase

You buy licenses in the Dodo Payments store. Dodo Payments is the merchant of record and processes your name, e-mail address, billing address and payment data under its own responsibility. We receive from Dodo Payments the data we need for license management and support (e.g. name, e-mail address, purchased edition, license key). Legal basis: Art. 6(1)(b) GDPR. The Dodo Payments privacy policy (dodopayments.com) also applies.

## 5. Update check

At most once a day PLC# asks GitHub (GitHub Inc., USA) whether a new version is available. No license, device or project data is sent; GitHub receives your IP address for technical reasons. Legal basis: Art. 6(1)(f) GDPR (legitimate interest in secure, up-to-date software). You can turn the check off in the settings. Update downloads also come from GitHub.

## 6. AI Chat (optional)

The AI Chat is optional. With a **local model** (for example Ollama or LM Studio on your computer) all data stays on your device; the chat then works without internet.

If you choose a **cloud provider** yourself (Anthropic, OpenAI, Google) and enter your own API key, PLC# sends your messages, attached files and the results of the tools the AI calls (for example variable names, values, diagnostic data) directly to that provider. We receive none of it. The provider processes the data under its own responsibility according to its terms and privacy policy; in the free tier of Google AI Studio, Google may use inputs to improve its services. The same applies to the AI assistance in the POU Editor: *Translate comments* only sends the comment texts, *Explain block* sends the code of the block. PLC# stores keys and chats only locally, both encrypted for your Windows user.

## 7. PLC# Remote app (optional)

The Android app *PLC# Remote* only connects to PLC# Companion on your own PC, directly over Wi-Fi or Bluetooth and encrypted. There is no server in between, and the app sends nothing to us or to anyone else on the internet.

- **Camera:** only to read the QR code when pairing. The picture is evaluated on the smartphone and not stored.
- **Bluetooth and network:** only for the connection to your PC. The app does not scan for devices nearby and does not request your location.
- **Messages from the Messenger** (if switched on): come directly from your PC and appear as a notification, depending on your Android settings also on the lock screen. The app only remembers which messages it received last, not their content.
- **Fingerprint, face or PIN** (if switched on): checked by Android. The app only learns whether the check was successful.
- **Stored** on the smartphone are the name and address of your PC, the pairing key (protected by Android), your settings and entries of the Commissioning Report that have not been delivered yet. For each paired smartphone, the Companion stores its name, platform, the time of pairing and of the last connection, and the key (protected for your Windows user). Removing the smartphone in the Companion, or uninstalling the app, deletes this data there.

## 8. Crash reports

When an error occurs, PLC# stores a report on your PC (at most 20, the oldest are deleted). User name, computer name, paths and keys are made unrecognisable. The report is **not sent automatically**: you see it in full first and decide yourself whether to send it to us via GitHub or e-mail.

## 9. Embedded web pages, web service of the Messenger and links

If you embed a web page or camera in a dashboard, PLC# opens this address directly. As in any browser, its operator receives your IP address and can set cookies; they are kept in a separate browser profile on your PC.

The Messenger can additionally send messages to a web service. This is off until you set it up for a message. Each time the message is triggered, and with *Send test*, PLC# then sends the following directly to the address you entered:

- the message, whose content you define (for example title, text, name of the connection, time and values of variables),
- the credentials you stored for it,
- your IP address, for technical reasons.

We receive none of it. You or your company are responsible for the content and for the choice of recipient. With an `http://` address the transmission is not encrypted, so use `https://` where possible. PLC# stores the password or token and the history of the last 200 messages only locally, both encrypted for your Windows user.

Links to vendor pages, documentation or a Google search are only opened in your browser when you click them.

## 10. What is stored on your PC

PLC# stores settings, tables, dashboards, recordings and caches only locally in your Windows user profile. Some of these files can contain names of persons if you enter them or accept the suggested Windows user name:

- **Commissioning Report and IO Check:** who checked an item and when,
- **Write journal:** which value was written to the controller when and by which tool, for the app including the name of the smartphone. It is not deleted automatically because it serves as a record during commissioning; you can delete the files yourself at any time.

You or your company are responsible for this information. We have no access to it.

## 11. Feedback and contact

Feedback and contact only open your browser (GitHub Issues/Discussions) or your e-mail program when you click them. You decide what you send. We use e-mails only to answer your request (Art. 6(1)(b) or (f) GDPR) and delete them once they are no longer needed and no retention obligation applies. E-mails to support@plcsharp.dev are forwarded by the service Cloudflare to our mailbox at Google (Gmail).

## 12. GitHub repository

The project page and downloads are hosted on GitHub. When you visit these pages, GitHub processes data under its own responsibility and privacy policy. We do not use any trackers there.

## 13. Transfers to third countries

Dodo Payments, GitHub, Microsoft, Cloudflare and Google, as well as the AI providers you choose (section 6), may process data outside the EU, in particular in the USA, based on the safeguards of these providers, such as the EU Commission's standard contractual clauses or certification under the EU-US Data Privacy Framework.

## 14. Retention

License data is kept as long as the license exists and afterwards as long as statutory retention obligations require. You can delete what PLC# stores on your device (settings, license state, caches) at any time: when removing PLC# with the setup, clear “Keep settings, snippets and templates”, and all data of the tools is deleted; the license state stays in the registry (under `HKEY_CURRENT_USER\SOFTWARE`, encrypted and under a calculated name) for a later installation; we tell you how to remove it on request by e-mail. We release the activation in the license service on request by e-mail.

## 15. Your rights

You have the right to access, rectification, erasure, restriction of processing, data portability and to object to processing based on Art. 6(1)(f) GDPR. Write to the e-mail address above. You can also lodge a complaint with a data protection supervisory authority, e.g. in your place of residence or the one responsible for our registered office.
