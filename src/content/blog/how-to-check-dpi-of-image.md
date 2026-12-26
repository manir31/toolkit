---
title: "How to check the DPI of an image"
description: "See the DPI of any picture on Windows, Mac, iPhone and Android, and find out if it has enough pixels for the print size you want."
date: 2026-12-26
tool: image-size-checker
showTool: true
image: "/blog/how-to-check-dpi-of-image.svg"
tags: ["image size", "dpi", "print"]
---

**Drop your picture in the checker at the top of this page and read the DPI in file column.** On Windows, right click the picture, choose Properties and open the Details tab. On a Mac, open it in Preview and choose Tools, Show Inspector.

There is one thing to know first. The DPI number does not tell you if a picture is sharp. The pixels do. The checker shows both.

## Check it online, on any device

1. Go to the [Image Size Checker](#article-tool-title) at the top of this page.
2. Drop one or many pictures. On a phone, tap the box and choose them from your photos.
3. Read **DPI in file** and **Sharp print, 300 DPI**.

Nothing is uploaded. This is also the easy way on an iPhone or an Android phone, where you would otherwise need an app.

## Windows

1. Right click the picture and choose **Properties**.
2. Open the **Details** tab.
3. Look for **Horizontal resolution** and **Vertical resolution**.

Be careful with 96. Windows can show 96 when the file has [no DPI in it at all](https://dev.to/pixotter/how-to-check-image-dpi-on-windows-mac-and-online-n8n), which is common for screenshots and web pictures. Our checker says **Not set** for those.

## Mac

1. Open the picture in **Preview**.
2. Choose **Tools**, then **Show Inspector**.
3. Look for **Image DPI**.

## Photoshop

Choose **Image**, then **Image Size**, and read the **Resolution** box.

## What DPI do you need?

This table shows the pixels your picture needs for each print size.

| Print | 300 DPI, sharp | 200 DPI, good | 150 DPI, from a distance |
| --- | ---: | ---: | ---: |
| 4 x 6 in | 1,200 x 1,800 | 800 x 1,200 | 600 x 900 |
| 5 x 7 in | 1,500 x 2,100 | 1,000 x 1,400 | 750 x 1,050 |
| 8 x 10 in | 2,400 x 3,000 | 1,600 x 2,000 | 1,200 x 1,500 |
| 8.5 x 11 in | 2,550 x 3,300 | 1,700 x 2,200 | 1,275 x 1,650 |
| 11 x 14 in | 3,300 x 4,200 | 2,200 x 2,800 | 1,650 x 2,100 |
| 16 x 20 in | 4,800 x 6,000 | 3,200 x 4,000 | 2,400 x 3,000 |
| 24 x 36 in | 7,200 x 10,800 | 4,800 x 7,200 | 3,600 x 5,400 |

If your picture has at least that many pixels, it is good enough, no matter what DPI the file says.

## Work out the real DPI

Divide the pixels by the inches you want to print.

* A picture 3,000 pixels wide, printed 10 inches wide, is 300 DPI.
* The same picture printed 20 inches wide is 150 DPI.
* The same picture printed 40 inches wide is 75 DPI, which looks soft up close.

The [Inches to Pixels Calculator](/tools/inches-to-pixels-calculator/) does this for you.

## A shop asks for 300 DPI. What now?

1. Find the print size, such as 5 x 7 inches.
2. Multiply by 300. That gives 1,500 x 2,100 pixels.
3. Check that your picture has at least that many.
4. If it has more, make it the exact size with the [Image Resizer](/tools/image-resizer/).
5. If it has fewer, look for the original photo. Changing the DPI number alone does not add detail.

## Common questions

**Is 72 DPI bad?** Not by itself. A large photo from a camera can say 72 and still print well, because it has plenty of pixels.

**Are DPI and PPI the same?** People use them for the same thing. PPI is pixels per inch in a picture, and DPI is dots per inch from a printer.

**Why does my picture have no DPI?** The program that saved it did not write one. Screenshots and pictures from websites often have none.

**How do I check the DPI of a PDF?** A PDF has a page size instead, and each picture inside can be different. Save the page as a picture with [PDF to JPG](/tools/pdf-to-jpg/) if you need pixels.

**What are the pixels for other photo sizes?** See [photo sizes in pixels](/blog/photo-sizes-in-pixels/).
