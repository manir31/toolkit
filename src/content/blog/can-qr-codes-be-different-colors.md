---
title: "Can QR codes be different colors? We tested 22 pairs"
description: "Yes, if the dots are much darker than the background. We ran 1,320 scans on 22 color pairs to see which ones work and which ones fail."
date: 2026-12-26
tool: qr-code-generator
showTool: true
image: "/blog/can-qr-codes-be-different-colors.svg"
tags: ["qr code", "design", "color"]
---

**Yes. A QR code can be almost any color, as long as the dots are clearly darker than the background.** Dark blue, dark green, dark purple, brown and dark red on white all worked every time in our test. Pale dots, and light dots on a dark background, failed often.

## What we tested

We made the same QR code in 22 color pairs. For each pair we made 20 pictures: five clean ones, five blurred, five in dim light and five with a bright glare on one side. We tilted the last three groups a little, as a hand would.

Then we gave every picture to three free QR readers that many apps and websites are built on: jsQR, ZXing and OpenCV. That is 60 tries for each pair and 1,320 in all.

These are software readers on a computer, not phones in a shop. Phone cameras can do better or worse, so use this to choose colors, then test your own code.

![The 22 color pairs we tested, each with the number of reads out of 60](/blog/qr-color-test.png)

## The results

| Dots on background | Contrast | jsQR | ZXing | Open CV | Total of 60 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Black on White | 21.0 | 20 | 20 | 20 | 60 |
| Black on Yellow | 17.2 | 20 | 20 | 20 | 60 |
| Dark blue on White | 13.3 | 20 | 20 | 20 | 60 |
| Dark purple on White | 11.2 | 20 | 20 | 20 | 60 |
| Brown on White | 10.8 | 20 | 20 | 20 | 60 |
| Dark blue on Light pink | 10.2 | 20 | 20 | 20 | 60 |
| Dark red on White | 10.0 | 20 | 20 | 20 | 60 |
| Dark green on White | 8.0 | 20 | 20 | 20 | 60 |
| Dark green on Cream | 7.3 | 20 | 20 | 19 | 59 |
| Bright red on White | 4.2 | 20 | 20 | 19 | 59 |
| Black on Bright red | 5.0 | 19 | 20 | 19 | 58 |
| Hot pink on White | 3.0 | 18 | 20 | 20 | 58 |
| Bright blue on White | 3.7 | 17 | 20 | 20 | 57 |
| Orange on White | 2.2 | 13 | 20 | 20 | 53 |
| Black on Dark blue | 1.6 | 12 | 19 | 20 | 51 |
| Sky blue on White | 1.8 | 0 | 20 | 20 | 40 |
| Light gray on White | 1.7 | 0 | 20 | 20 | 40 |
| White on Dark blue | 13.3 | 18 | 20 | 0 | 38 |
| Yellow on White | 1.2 | 0 | 20 | 18 | 38 |
| White on Black | 21.0 | 8 | 20 | 0 | 28 |
| Yellow on Black | 17.2 | 8 | 20 | 0 | 28 |
| Bright red on Bright green | 1.3 | 2 | 20 | 5 | 27 |

Each reader had 20 tries. Contrast compares how bright the two colors are. Black on white is the highest, at 21 to 1.

## What we learned

* **Dark on light is safe.** Every pair with dark dots and a contrast of 7 to 1 or more was read at least 59 times out of 60.
* **The background can have color too.** Black on yellow and dark blue on light pink were as good as black on white.
* **Bright colors on white are a small risk.** Red, blue and pink were read 57 to 59 times. Orange dropped to 53.
* **Pale dots fail in some readers.** jsQR could not read sky blue, light gray or yellow on white even once.
* **Two bright colors together are the worst.** Red on green was read 27 times out of 60. The colors look different to you, but they are almost equally bright.
* **Swapping dark and light is risky.** White on black has the highest contrast there is, yet it was read only 28 times. OpenCV missed it every time. Some readers expect dark dots on a light background.

## Rules for a colored QR code

1. Keep the dots darker than the background.
2. Aim for a contrast of at least 4 to 1, and 7 to 1 for print.
3. Leave a clear border around the code, in the background color.
4. If you use two dot colors, make sure that both are dark.
5. Use plain dark dots for small codes, low light or shiny paper.
6. Avoid red dots if a shop till will scan the code. [GS1](https://ref.gs1.org/docs/2025/GS1-2D-colour-guide-i10-f-25-02-10), the group behind product barcodes, says that those scanners use red light and may see a red code as blank.

## Make a colored QR code

1. Go to the [QR Code Generator](#article-tool-title) at the top of this page and type your link.
2. Choose a color for the dots and one for the background.
3. Read the note under the code. It says **Good contrast**, or warns you when the pair is weak or swapped.
4. Download it, print one copy and scan it with two phones.

If you need white dots on a dark design, put the code in a white box instead. It looks clean and every reader can handle it.

## Common questions

**Can a QR code be white on black?** Some readers can handle it and some cannot. One of our three readers failed on it every time.

**Can a QR code have more than one color?** Yes, if every dot color is dark enough against the background. The palest one decides if the code works.

**Do colored QR codes expire?** No. Color has nothing to do with it. See [do Canva QR codes expire](/blog/do-canva-qr-codes-expire/).

**Can the background be see through?** It can, but then the surface behind it becomes the background. On a dark surface the code may stop working.

**Can I put a logo in it?** Yes. The generator then uses the highest error correction, so the code can lose some dots and still work.
