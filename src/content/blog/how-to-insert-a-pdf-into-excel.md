---
title: "How to insert a PDF into Excel"
description: "Three ways to put a PDF in Excel: attach the whole file, show a page as a picture, or turn its table into cells you can edit."
date: 2026-12-26
tool: pdf-to-excel
showTool: true
image: "/blog/how-to-insert-a-pdf-into-excel.svg"
tags: ["pdf", "excel"]
---

**To attach a PDF, go to Insert, Object, Create from File, choose the PDF and tick Display as icon.** If you want the numbers and not the file, turn its table into cells with the tool at the top of this page.

## Pick the way that fits

| You want to | Best way | Can you edit the numbers? |
| --- | --- | --- |
| Keep the whole PDF with the sheet | Attach it as an object | No |
| Let people see a page at once | Insert the page as a picture | No |
| Use the numbers in formulas | Turn the table into cells | Yes |
| Keep the workbook small | Add a link to the PDF | No |

## Way 1: attach the PDF file

1. Click the cell where you want it.
2. On the **Insert** tab, in the **Text** group, press **Object**.
3. Open the **Create from File** tab and press **Browse**.
4. Choose your PDF.
5. Tick **Display as icon** for a small icon. If you do not, Excel shows the first page.
6. Press **OK**. Double click the icon to open the PDF.

The steps are from [Microsoft](https://support.microsoft.com/en-us/excel/insert-an-object-in-your-excel-spreadsheet). The same page explains one choice that matters:

* **Embedded** is the normal way. A copy of the PDF is saved in the workbook. The workbook gets larger, and later changes to the PDF do not show.
* **Link to file** saves only the location. The workbook stays small, but the link breaks if the PDF moves.

Microsoft also says that adding an object turns off AutoSave. For a file that many people edit together, use a normal link instead.

## Way 2: show a page as a picture

1. Turn the page into a picture with [PDF to JPG](/tools/pdf-to-jpg/).
2. In Excel, go to **Insert**, then **Pictures**, and choose the file.
3. Drag a corner to change the size.

This is the best choice for a sheet that you will print or send, because people see the page without a double click.

## Way 3: turn the table into cells

### With the tool on this page

1. Go to [PDF to Excel](#article-tool-title) at the top of this page and choose your PDF.
2. Press **Save as CSV**.
3. Open the CSV file in Excel.
4. If two columns are joined, choose **Tight** for the column gap. If one column is split in two, choose **Wide**.

It works on any computer and any version of Excel, and the PDF is not uploaded. It is made for simple tables of real text. A scanned PDF is a picture of a page, so there is no text to read.

### With Excel itself

1. Open the **Data** tab.
2. Choose **Get Data**, **From File**, **From PDF**.
3. Pick your file, then pick the table in the list.
4. Press **Load**, or **Transform Data** to clean it first.

This needs [Microsoft 365 on Windows](https://support.microsoft.com/en-us/Excel/power-query-data-sources-in-excel-versions). Microsoft does not list it for Office 2016, Office 2019 or Excel for Mac.

## If it does not work

* **The option From PDF is missing.** Your version of Excel does not have it. Use the tool on this page.
* **The icon does not open.** The computer needs a program that opens PDF files.
* **The workbook is too large.** Shrink the PDF first with [Compress PDF](/tools/compress-pdf/), or add a link.
* **The table has odd rows.** Page numbers and headings can land in the cells. Delete those rows after you open the file.

## Common questions

**Can I insert more than one page as a picture?** Yes. Save each page as a picture and add them one by one.

**Can I put a PDF inside one cell?** Not really. The icon sits on top of the sheet. You can make it small and place it over a cell.

**How do I do the opposite?** To turn a table into a PDF, save the sheet as CSV and use [CSV to PDF](/tools/csv-to-pdf/).

**How do I copy only a few lines?** See [how to copy text from a PDF](/blog/how-to-copy-text-from-a-pdf/).
