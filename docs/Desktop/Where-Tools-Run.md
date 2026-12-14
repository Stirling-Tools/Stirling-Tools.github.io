---
title: Where your tools run
sidebar_label: Where tools run
sidebar_position: 3
description: Which desktop app tools run on your computer, which go to Stirling Cloud or your server, and what the cloud badge means.
---

# Where your tools run

Whether your file leaves your computer depends on your [connection mode](./Connection-Modes.md).

If your administrator enables [local document processing](./Managed-Deployment.md#document-privacy), documents stay on the device in every mode. Once the app has checked which tools can run on your computer, it shows just those tools and conversion formats. Server storage, shared signing and the Processor are turned off. You can still sign in and manage your account and billing. The defaults below apply when this policy is not enabled.

## Local Only

- Every tool runs on your computer. Nothing is uploaded.
- Tools with a cloud badge run on Stirling Cloud or your server. Running one asks you to sign in to Stirling Cloud or connect to a server.
- Converting Office files, HTML, web pages, Markdown, email or eBooks to PDF, PDF to Word, PowerPoint, RTF, HTML, XML or EPUB, **Prepare for Archive (PDF/A)** and **Detect & Split Scanned Photos** run on your computer once you sign in.

## Stirling Cloud

- Tools run on your computer whenever the built-in engine can run them. The rest show a cloud badge and are sent to Stirling Cloud ([Files and privacy](../Cloud/Files-and-Privacy.md)).
- Running tools by hand doesn't use credits. AI, processing folders and pipelines always use Stirling Cloud and use credits ([Plans, credits and billing](../Cloud/Plans-and-Billing.md)).

## Self-Hosted

- Tools run on your server, even ones your computer could run.
- Tools that use something on your computer run on your computer. **Sign with Certificate** with **This device** signs with the digital IDs and smart cards on your computer, so your keys never leave it.
- If the server can't be reached, a **Your Stirling-PDF server is unreachable** banner appears and tools the built-in engine supports run on your computer until it's back.
- Tools your server has turned off appear dimmed.

## Tools that usually need Cloud or a server

- OCR and **Auto Rotate**
- Converting PDF to CBR
- **Repair** and **Replace & Invert Color**
- The **Convert images to line art** option in **Compress**

## Features that need Cloud or a server

- **AI assistant** - Stirling Cloud, or your server if its admin has set up AI ([AI assistant](../Tools/Guides/AI-Assistant.md)).
- **Classify** - Stirling Cloud only.
- **Processing folders and pipelines** - see [Processing folders](../Tools/Workspace/Processing-Folders.md).
- **Processor** - not in the desktop app. Use it in a web browser ([Processor](../Processor/Processor.md)).
