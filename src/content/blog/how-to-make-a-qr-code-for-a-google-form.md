---
title: "How to make a QR code for a Google Form"
description: "Copy the responder link, paste it in the free tool and download your code. Includes how to avoid the edit link mistake and the sign in screen."
date: 2026-12-26
tool: url-qr-code-generator
showTool: true
image: "/blog/how-to-make-a-qr-code-for-a-google-form.svg"
tags: ["qr code", "google forms"]
---

**In Google Forms, press Publish, choose Copy responder link, and paste that link in the tool at the top of this page. Your QR code is ready to download.** It is free, needs no account and has no end date.

## Make the QR code

1. Open your form and press **Publish** at the top right.
2. Under **Manage**, set who can respond. For a poster or a flyer, choose **Anyone with the link**.
3. Press **Published**, then **Copy responder link**. Tick **Shorten URL** if you see it.
4. Paste the link in the [URL QR Code Generator](#article-tool-title) at the top of this page.
5. Download it as PNG for documents, or SVG for a print shop.

These menu names come from [Google's help page](https://support.google.com/docs/answer/2839588?hl=en).

## Use the right link

The most common mistake is to copy the address from the top of the browser while you edit the form. That is your editing page. People who scan it cannot fill in the form.

| The link has this in it | What it opens | Use it? |
| --- | --- | --- |
| forms.gle | The form to fill in, short link | Yes, best |
| /viewform | The form to fill in | Yes |
| /edit | Your editing page | No |
| /spreadsheets | The answers in Google Sheets | No |

## Why the short link is better

A longer link makes a QR code with more dots. We made both kinds to compare.

| Link | Length | Dots across |
| --- | ---: | ---: |
| forms.gle short link | About 35 characters | 29 |
| Full link with /viewform | About 100 characters | 41 |

Fewer dots means each dot is bigger at the same print size. That makes the code easier to scan from far away or in poor light.

## Stop the sign in screen

If people see a Google sign in page, one of these settings is on. The list is from [Jotform](https://www.jotform.com/google-forms/google-forms-allow-responses-without-sign-in/) and [Stony Brook University](https://it.stonybrook.edu/help/kb/setting-google-form-so-anyone-or-sbu-and-sbm-can-respond).

* **Limit to 1 response** is on.
* **Collect email addresses** is set to **Verified**.
* The form has a **File upload** question.
* **Allow response editing** is on.
* The form is only open to people in your school or company.

## Test it before you print

1. Open a private window and paste the link. The form should open with no sign in.
2. Scan the code with two different phones.
3. Send one test answer and check that it arrives.
4. Delete the test answer.

Then add a short line next to the code, such as "Scan to sign up". People scan more when they know what they get.

## Other ways

* **In Chrome on a computer.** Open the live form, press the three dots, then **Cast, save, and share**, then **Create QR code**. [Google's page](https://support.google.com/chrome/answer/10051760?hl=en) has the steps. Make sure that you are on the live form and not the editing page.
* **With your own colors.** Use the full [QR Code Generator](/tools/qr-code-generator/). Read [which QR code colors work](/blog/can-qr-codes-be-different-colors/) first.

## Common questions

**Does Google Forms make QR codes by itself?** [Jotform's guide](https://www.jotform.com/google-forms/how-to-create-a-qr-code-for-a-google-form/) says it has no built in option. The Google help page for sharing a form does not mention one either.

**Does the QR code expire?** The code does not. It works for as long as the form is published and open to responses.

**Can I change the questions after printing?** Yes. The link stays the same, so the code still works.

**Can I see how many people scanned it?** Not with this kind of code. The number of answers in the form tells you how many people finished it.
