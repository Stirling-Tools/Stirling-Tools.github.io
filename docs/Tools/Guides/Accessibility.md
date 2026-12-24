---
sidebar_position: 9
title: PDF accessibility
description: Check a PDF against PDF/UA and tag its content so screen readers can read it.
sidebar_label: Accessibility
---

# PDF accessibility

**PDF accessibility** checks a PDF against the PDF/UA standard, then lets you tag and describe the parts screen readers miss.

## Open it

- Select one or more PDFs and open **PDF accessibility** from the tool picker, under Verification.
- Or open a PDF in the viewer and click **Accessibility** in the viewer's top bar.

Tagging works in windows wider than 1024 pixels. Smaller windows show the report.

## Check and fix a PDF

1. Pick a standard at the top: **PDF/UA-1** or **PDF/UA-2 (PDF 2.0)**. The check runs straight away.
2. Read the result: **Pass**, **Partial** or **Fail**, with a **Breakdown** of issues and a list of **Manual checks** to tick off yourself. With several files, pick one from the list above the results.
3. If the PDF doesn't pass, click **Auto-tag** to tag the whole document in one go. It guesses headings and headers or footers, so check headings, lists and reading order afterwards. If it passes, click **Show tagging tool** to look over the tags yourself.
4. Click an issue's fix button, such as **Tag content on page 1** or **Describe the image on page 1**, to jump to that spot in the viewer. The review card beside the page shows how to tag what's selected.
5. In the **Language** and **Metadata & settings** sections, set the document's **Language** and **Title**.
6. Once everything is tagged, tick **Mark the document as tagged**. Once the file meets the standard, tick **Declare file as PDF/UA-1 compliant** (or the PDF/UA-2 version).
7. Click **Save PDF** at the bottom of the panel to apply your tags to the file in your workspace.
8. Click **Download accessibility report** (the download icon) at the bottom of the panel to save the results, including your manual check ticks, as a PDF.

## What you can tag

Click a block, image or shape on the page. Shift-click to select several at once.

- **Text** - under **Text type**, choose **Paragraph**, **Heading 1** to **Heading 3**, **Quote**, **Note**, **Code**, **Formula** or **Caption**.
- **Headers, footers, page numbers and watermarks** - under **Ignored by screen readers**, mark them so screen readers skip them.
- **Images and shapes** - choose **Figure** or **Formula** and describe it, or press `D` to mark them as decorative. Shapes selected together are tagged as one graphic.
- **Tables** - select the table's text and, under **Content type**, choose the **Table** option. Tick **Header row** or **Header column**, or set each cell under **Cell type**.
- **Lists and tables of contents** - select the text and, under **Content type**, choose the **List** or **Table of contents** option.
- **Links, comments and form fields** - give each a tag and a description.

Tick **Show tags on every block** to see the tags across the page. For shortcuts, see [Keyboard shortcuts](../Workspace/Keyboard-Shortcuts.md#pdf-accessibility-shortcuts).
