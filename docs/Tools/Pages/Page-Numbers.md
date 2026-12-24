---
sidebar_position: 15
title: Add Page Numbers
description: Number every page, or only the pages you choose, or add Bates numbers, in a set position and format.
sidebar_label: Add Page Numbers
---

# Add Page Numbers

**Add Page Numbers** stamps a number on every page, or only the pages you choose.

1. Open **Add Page Numbers** and add your file.
2. Click a square on the preview to choose where the number goes. The default is bottom centre.
3. Set which pages and numbers to use:
   - **Pages to Number** - leave blank for all pages, or enter pages such as `2-6` to skip a cover.
   - **Starting Number** - the first number shown, for example `2` so the numbers match the real page.
4. Under **Customise Appearance**, set the **Margin Size**, **Font Size** and **Font Name**. **Zero-pad** adds leading zeros, so a width of 3 shows 2 as `002`.
5. Under **Custom Text Format**, wrap the number in your own words, for example `Page {n} of {total}`. **Variables** inserts `{n}` (page number), `{total}` (number of pages in the file) or `{filename}` (file name without the extension).
   - Set **Style** to **Bates** to number every page with a **Prefix**, **Suffix**, **Digits** (1-15, default 6) and **Start at**, for example `ABC000001`. The number runs on across all selected files in the order shown. In an automation, each file starts from **Start at**.
6. Click **Add Page Numbers**.

For other text on every page, such as a footer, use [Add Stamp to PDF](../Editing/Add-Stamp.md).
