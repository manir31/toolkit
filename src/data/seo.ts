// Search copy for pages that already rank or have real demand (from the Dec 22 keyword research).
// title: shown in search results and the browser tab (the site name is added after it, keep it near 48 characters or less).
// description: the snippet under the title, aim for 150 characters.
// about: short paragraphs shown under the tool, written around the exact phrases people search.
// faq: extra questions added to the page and to its FAQ data.
import type { Faq } from './faq';

export type Seo = { title?: string; description?: string; about?: string[]; faq?: Faq[] };

export const seo: Record<string, Seo> = {
  'strikethrough-text-generator': {
    title: 'Strikethrough Text Generator (Copy and Paste)',
    description: 'Put a line through words with this free strikethrough text generator. Copy the crossed out text and paste it into Discord, Instagram, X, WhatsApp or Docs.',
    about: [
      'A strikethrough text generator draws a line through your words, like this: s̶t̶r̶i̶k̶e̶. It is useful when you want to cross out a price, show an edit, or add a joke to a post. The result is made from special characters, so it keeps the line when you paste it into apps that do not have a strikethrough button.',
      'Type or paste your words, copy the result, and paste it anywhere. If you only need a line through words in Discord, WhatsApp or Slack, those apps also have their own marks, and the Discord Text Formatter on Pebblebox can add them for you.',
    ],
    faq: [
      { q: 'How do I put a line through words in Instagram or X?', a: 'Those apps have no strikethrough button. Type your words here, copy the result, and paste it into your bio or post. The line is part of the characters, so it stays.' },
      { q: 'Why does the line look different on some phones?', a: 'The line is a combining character, and each device draws it with its own font. It can sit a little higher or lower, but the text is still crossed out.' },
    ],
  },
  'duplicate-word-finder': {
    title: 'Duplicate Word Finder and Repeat Word Checker',
    description: 'Find repeated words in your text with this free duplicate word checker. See which words repeat most and how often, with nothing uploaded.',
    about: [
      'Repeating the same word too often makes writing feel flat. This repeat word checker lists every word that appears more than once and shows how many times, so you can swap some for a better word or cut a sentence.',
      'Paste an essay, an email or a blog draft. The check runs in your browser, so your text stays private. For the cleanest result, look first at the words used five or more times, and ignore small words such as the, and and of.',
    ],
    faq: [
      { q: 'Does it find words that appear next to each other, like "the the"?', a: 'It counts every repeat of a word anywhere in your text. Look at words with a count of 2 or more, then search your draft for them.' },
      { q: 'How many repeats are too many?', a: 'It depends on the word. Small words repeat a lot in normal writing. For a strong word such as a verb or an adjective, more than two or three in a short piece is worth changing.' },
    ],
  },
  'text-reverse': {
    title: 'Reverse Text Generator: Flip Words and Letters',
    description: 'Reverse text online. Flip the letters, the order of the words or the order of the lines, then copy the result. Free and private.',
    about: [
      'This reverse text generator turns your sentence around. It can flip every letter so hello becomes olleh, reverse the order of the words, or reverse the order of the lines in a list.',
      'People use reversed text for puzzles, games, social posts and quick checks of palindromes. Type your text, choose what to reverse, and copy the result.',
    ],
    faq: [{ q: 'What is the difference between reversing letters and reversing words?', a: 'Reversing letters turns "good day" into "yad doog". Reversing words keeps each word and turns it into "day good".' }],
  },
  'reverse-text': {
    title: 'Reverse Text Generator: Flip Words and Letters',
    description: 'Reverse text online. Flip the letters, the order of the words or the order of the lines, then copy the result. Free and private.',
    about: [
      'This reverse text generator turns your sentence around. It can flip every letter so hello becomes olleh, reverse the order of the words, or reverse the order of the lines in a list.',
      'People use reversed text for puzzles, games, social posts and quick checks of palindromes. Type your text, choose what to reverse, and copy the result.',
    ],
  },
  'hex-to-text-converter': {
    title: 'Hex to Text Converter (Decode Hexadecimal)',
    description: 'Convert hexadecimal to text and text to hex. Decode a hex string into readable letters, free and in your browser.',
    about: [
      'Hexadecimal, or hex, writes each character as two digits from 0 to 9 and A to F. For example 48 65 6C 6C 6F is the word Hello. This converter turns a hex string into text, and text back into hex.',
      'Paste your hex with or without spaces. If the output looks like nonsense, check that the hex is plain text and not a file or a number, and that it has an even number of digits.',
    ],
    faq: [
      { q: 'How do I decode a hex string to letters?', a: 'Paste the hex into the box, and the readable text appears. Each pair of hex digits is one character, so 41 is A and 61 is a.' },
      { q: 'Does it support accents and emoji?', a: 'Yes. Text is handled as UTF 8, so characters outside plain English turn into more than one pair of hex digits.' },
    ],
  },
  'morse-code': {
    title: 'Morse Code Translator: Morse Code to Text',
    description: 'Translate Morse code to text and text to Morse code. Free, with sound playback, and nothing leaves your browser.',
    about: [
      'Morse code writes letters as short dots and long dashes. Use this translator to read a Morse message as text, or to turn your own words into dots and dashes.',
      'Use a space between letters and a slash between words. To decode, paste your dots and dashes in the box and the plain text appears.',
    ],
    faq: [{ q: 'How do I write a space between words in Morse code?', a: 'Put a slash between words and a single space between letters, for example ... --- ... / ... --- ...' }],
  },
  'morse-code-to-text': {
    title: 'Morse Code to Text Translator (Decode)',
    description: 'Decode Morse code to text online. Paste dots and dashes and read the message, free and private.',
    about: [
      'Paste your dots and dashes and the message appears in plain letters. Use a space between letters and a slash between words.',
      'The same tool also turns text into Morse code if you need to send a message the other way.',
    ],
  },
  'zalgo-text-generator': {
    title: 'Zalgo Text Generator (Glitch and Creepy Text)',
    description: 'Make zalgo text, also called glitch or creepy text, and copy it. Free zalgo generator for Discord, X and Instagram.',
    about: [
      'Zalgo text stacks small marks above, inside and below letters so the words look broken or haunted. It is popular for horror posts, memes and usernames.',
      'Type your words and choose how strong the effect should be. Light zalgo stays readable. Heavy zalgo can spill into the lines above and below, and some sites remove it.',
    ],
    faq: [{ q: 'Is zalgo text safe to paste?', a: 'Yes, it is plain text. Some apps and screen readers handle it badly, so avoid it in places where people need to read your text easily.' }],
  },
  'title-case-converter': {
    title: 'Title Case Converter for Headlines and Titles',
    description: 'Convert text to title case in one click. Free title case converter for headlines, blog titles and essays. Runs in your browser.',
    about: [
      'Title case capitalizes the main words of a title and leaves small words such as a, of and the in lower case. Paste your headline and copy a clean version.',
      'Style guides differ on small words, so check the rules for your school or publication if you must follow one. For plain upper, lower or sentence case, use the Case Converter.',
    ],
  },
  'titlecase-converter': {
    title: 'Titlecase Converter for Headlines and Titles',
    description: 'Convert text to title case in one click. Free titlecase converter for headlines, blog titles and essays.',
    about: ['Paste your headline and copy it back in title case, with the main words capitalized and small words such as a, of and the left in lower case.'],
  },
  'word-scrambler': {
    title: 'Word Scrambler: Scramble and Shuffle Letters',
    description: 'Scramble the letters in words online. Make word puzzles, shuffle letters or mix up text for games. Free and private.',
    about: [
      'A word scrambler mixes up the letters of each word. Teachers use it for spelling puzzles, and players use it to make word games.',
      'Type your words, scramble them, and copy the result. Press again for a new random order. If you want to solve a scramble instead, try the Anagram Solver.',
    ],
  },
  'shuffle-letters': {
    title: 'Shuffle Letters in Words (Free Letter Mixer)',
    description: 'Shuffle the letters in your words and mix them in a random order. Free and private.',
    about: ['Type or paste your words and the letters inside each word are mixed in a new random order. Press the button again for another shuffle.'],
  },
  'grayscale-image': {
    title: 'Grayscale Converter: Make a Photo Black and White',
    description: 'Convert a picture to grayscale online. Turn JPG, PNG or WebP photos black and white, free, with nothing uploaded.',
    about: [
      'A grayscale converter removes the colour from a photo and keeps only light and dark. Use it for printing, for a classic look, or to check how a design looks without colour.',
      'Drop your picture, check the preview and download it. Your photo never leaves your device.',
    ],
    faq: [{ q: 'Does it make the file smaller?', a: 'Often a little, but not always. If you need a much smaller file, run the result through the Image Compressor.' }],
  },
  'grayscale-converter': {
    title: 'Grayscale Converter: Make a Photo Black and White',
    description: 'Convert a picture to grayscale online. Turn JPG, PNG or WebP photos black and white, free, with nothing uploaded.',
    about: ['Drop your picture, check the preview and download it in black and white. Your photo never leaves your device.'],
  },
  'invert-image-colors': {
    title: 'Invert Image Colors Online (Negative Effect)',
    description: 'Invert the colors of any picture and see the negative. Free image color inverter that runs in your browser.',
    about: [
      'Inverting a picture swaps every colour for its opposite, so white becomes black and blue becomes orange. The result looks like a photo negative.',
      'Drop a picture and download the inverted copy. It is handy for scans of white text on black, for art effects, and for checking contrast.',
    ],
  },
  'markdown-formatter': {
    title: 'Markdown Formatter and Cleaner Online',
    description: 'Format and tidy Markdown online. Fix spacing, headings and lists in your Markdown text, free and in your browser.',
    about: [
      'This Markdown formatter cleans up headings, lists, spacing and blank lines so your notes and README files stay consistent.',
      'Paste your Markdown, review the result and copy it. Nothing is uploaded.',
    ],
  },
  'random-sentence-generator': {
    title: 'Random Sentence Generator for Writing Practice',
    description: 'Generate random sentences for writing practice, games and tests. Free, with as many sentences as you need.',
    about: [
      'Use random sentences as writing prompts, as test text for a design, or for classroom games. Choose how many you want and copy them.',
      'Each press gives a new set. The sentences are made on your device.',
    ],
  },
  'stock-profit-calculator': {
    title: 'Stock Profit Calculator: Gain, Loss and Return',
    description: 'Work out your stock profit or loss with fees included. Free stock profit calculator showing gain, return percent and break even price.',
    about: [
      'Enter the price you paid, the price you sold at, how many shares you had and any fees. The calculator shows your profit or loss, your return as a percent, and the break even price.',
      'This is a simple arithmetic tool, not financial advice. Taxes differ by country, so check the rules where you live.',
    ],
    faq: [{ q: 'How do I calculate profit on a stock?', a: 'Multiply the sell price by the number of shares, subtract what you paid for the shares, then subtract fees. Divide by what you paid to get the return as a percent.' }],
  },
  'instagram-post-resizer': {
    title: 'Instagram Post Resizer: 1080 x 1080 Photos',
    description: 'Resize a photo for an Instagram post at 1080 by 1080 pixels. Free, with crop or fit, and nothing is uploaded.',
    about: [
      'A square Instagram post is 1080 by 1080 pixels. This resizer crops or fits your picture to that size so it does not get cut off in the feed.',
      'Choose crop to fill the square, or fit to keep the whole picture with padding. Then download the result. For portrait posts use the Instagram Portrait Resizer at 1080 by 1350.',
    ],
    faq: [{ q: 'What size should an Instagram post be?', a: 'Square posts are 1080 by 1080 pixels. Portrait posts are 1080 by 1350, which takes more room in the feed.' }],
  },
  'make-square-image': {
    title: 'Make Image Square: Add Padding or Crop',
    description: 'Make any photo square online. Add colored padding or crop to a square for Instagram, profile pictures and thumbnails.',
    about: [
      'Turn a wide or tall picture into a square. Add padding in any colour to keep the whole picture, or crop the edges to fill the square.',
      'Choose the size, check the preview and download. Your picture stays on your device.',
    ],
  },
  'image-to-square': {
    title: 'Image to Square: Make a Photo Square',
    description: 'Make any picture square with padding or a crop. Free and private.',
    about: ['Add padding to keep your whole photo, or crop it to fill a square. Download the result in one click.'],
  },
  'mirror-image': {
    title: 'Mirror Image Tool: Flip a Photo Online',
    description: 'Mirror a picture left to right or top to bottom. Free mirror image tool that runs in your browser.',
    about: ['Flip a photo to its mirror image in one click. Use it to fix selfie photos that look reversed, or for symmetry effects. Download the new copy and keep the original.'],
  },
  'hex-to-hsl-converter': {
    title: 'HEX to HSL Color Converter',
    description: 'Convert a HEX color code to HSL, RGB and more. Free color converter with a live preview.',
    about: [
      'HEX codes such as #3366FF describe a colour for the web. HSL describes the same colour as hue, saturation and lightness, which is easier to adjust by hand.',
      'Type or paste a HEX code to see its HSL value and a preview. Copy the CSS line and paste it into your stylesheet.',
    ],
    faq: [{ q: 'How do I convert HEX to HSL?', a: 'Paste the HEX code here and the HSL value shows next to it. For example #FF0000 is hsl(0, 100%, 50%).' }],
  },
  'punctuation-remover': {
    title: 'Punctuation Remover: Strip Punctuation Marks',
    description: 'Remove punctuation from text online. Strip commas, periods, quotes and symbols, and keep apostrophes if you want. Free and private.',
    about: [
      'This punctuation remover deletes commas, full stops, question marks, quotes, brackets and other marks from your text. It is useful for word counts, text analysis, lyrics, and cleaning data.',
      'Choose whether to keep apostrophes and hyphens inside words, such as it\'s and well known, and whether to keep the marks that end sentences.',
    ],
    faq: [{ q: 'Will it remove spaces and line breaks?', a: 'No. Only punctuation marks and symbols are removed. Spaces and line breaks stay as they are.' }],
  },
  'remove-words': {
    title: 'Remove Words from Text Online',
    description: 'Delete chosen words from your text. Remove filler words, names or any list of words in one click. Free and private.',
    about: [
      'Paste your text, list the words you want gone, and the tool removes every match. It only removes whole words, so removing "he" will not change "the".',
      'Good for filler words such as very and really, for taking names out of a text, and for cleaning keyword lists.',
    ],
  },
  'add-quotes-to-text': {
    title: 'Add Quotes to Text: Lines, Words or All',
    description: 'Add quotation marks around each line, each word or a whole text. Choose straight or curly quotes. Free and private.',
    about: [
      'Wrap your text in quotes in one step. Choose double, single, curly or angle quotes, and decide if each line, each word or the whole text gets them.',
      'It is useful for turning a list into quoted values for code, SQL, CSV or a spreadsheet. Join the lines with commas to get a list ready to paste.',
    ],
  },
  'column-to-comma': {
    title: 'Column to Comma Separated List Converter',
    description: 'Turn a column from Excel or Sheets into a comma separated list. Add quotes, remove repeats and pick a separator. Free and private.',
    about: [
      'Copy a column from a spreadsheet, paste it here and get one line with commas between the items. Pick a different separator, such as a semicolon or a tab, if you need one.',
      'Add quotes around each item for SQL IN lists, and remove repeated items to clean up the list.',
    ],
    faq: [{ q: 'How do I turn an Excel column into a comma separated list?', a: 'Select the column, copy it, paste it into the box here, and copy the result. Each row becomes an item in a single line.' }],
  },
  'double-space-generator': {
    title: 'Double Space Generator for Text',
    description: 'Add double spaces between words, after sentences or blank lines between lines. Free and private.',
    about: [
      'Some teachers and old style guides ask for two spaces after a full stop. Others need double spaced lines or wide spacing for a design. This tool adds the extra space where you choose.',
      'Pick between words, after each sentence, between letters, or a blank line between lines, then copy the result.',
    ],
  },
  'sort-paragraphs': {
    title: 'Sort Paragraphs Alphabetically or by Length',
    description: 'Sort paragraphs from A to Z, Z to A, or by length. Free and private.',
    about: ['Paste paragraphs separated by a blank line and sort them. Useful for glossaries, lists of notes and answer keys.'],
  },
  'multiply-words': {
    title: 'Multiply Words: Repeat Words or Text',
    description: 'Repeat each word, each line or your whole text as many times as you want. Free and private.',
    about: ['Set how many times and what to repeat. Each word can repeat in place, or the whole text can repeat as a block. Handy for test data, practice drills and memes.'],
  },
  'discord-text-formatter': {
    title: 'Discord Text Formatter: Bold, Spoiler, Code',
    description: 'Format Discord messages with bold, italic, underline, strikethrough, spoiler, code blocks, quotes and headings. Copy and paste.',
    about: [
      'Discord reads small marks around your words and turns them into bold, italic, underline, strikethrough, spoilers, code and more. This formatter adds the marks for you, so you do not need to remember them.',
      'Type your message, pick a style and copy it into Discord. Headings and small grey text work on servers that have the newer Markdown turned on.',
    ],
    faq: [
      { q: 'How do I make text bold in Discord?', a: 'Put two stars on each side of the words, like **this**. Pick Bold here and the stars are added for you.' },
      { q: 'How do I make a spoiler in Discord?', a: 'Put two vertical bars on each side, like ||this||. People tap it to reveal the text.' },
    ],
  },
  'linkedin-text-formatter': {
    title: 'LinkedIn Text Formatter: Bold and Italic Posts',
    description: 'Make bold, italic and monospace text for LinkedIn posts, with bullet lines. Free LinkedIn post formatter. Copy and paste.',
    about: [
      'LinkedIn has no bold button in posts, but special characters look bold or italic and paste fine. This formatter turns your text into those characters, so your first line or key points stand out.',
      'Type your post, pick bold, italic, bold italic or monospace, add bullets, and copy. Use it for a few key words rather than a whole post, because styled text is harder for screen readers to read and is not searchable.',
    ],
    faq: [{ q: 'Can I bold text in a LinkedIn post?', a: 'Yes, by pasting bold looking characters. Type your words here, choose Bold, copy the result and paste it into your post.' }],
  },
  'add-symbols-to-text': {
    title: 'Add Symbols to Text: Between Words or Lines',
    description: 'Add a symbol or emoji between words, after every word, or at the start or end of lines. Free and private.',
    about: [
      'Put a star, a heart, a dot or any symbol between the words of your text. Choose between words, after every word, or at the start or end of each line.',
      'Use it for social bios, decorated captions and playful text. Copy the result and paste it anywhere.',
    ],
  },
  'decimal-to-text': {
    title: 'Decimal to Text Converter (Character Codes)',
    description: 'Convert decimal numbers to text and text to decimal character codes. Free and private.',
    about: [
      'Each letter has a number called a character code. A is 65, a is 97 and a space is 32. Paste numbers separated by spaces to read the text they spell, or switch direction to turn text into numbers.',
      'The numbers are Unicode code points, so emoji and accented letters work too.',
    ],
  },
  'number-to-words': {
    title: 'Number to Words Converter (Digits to Words)',
    description: 'Convert numbers to words, such as 1250 to one thousand two hundred fifty. Free, for cheques, invoices and homework.',
    about: [
      'Type a number and get it written out in words. It is useful for cheques, contracts, invoices and school work.',
      'Copy the words into your document. The conversion runs in your browser.',
    ],
  },

  // Round 2: image pages from the Dec 22 keyword gap against imagitool.com
  'gif-compressor': {
    title: 'Compress GIF: Make a GIF File Smaller',
    description: 'Compress a GIF online. Reduce GIF file size for email, chat and websites, free, with nothing uploaded.',
    about: ['Big GIFs fail to send and slow down pages. This GIF compressor makes the file smaller by cutting colours, frames or size, and shows you the new size before you download.', 'Start with a lower size or fewer colours. If it still looks smooth, try dropping some frames. Your GIF never leaves your device.'],
    faq: [{ q: 'How do I make a GIF smaller?', a: 'Reduce the width and height first, because size has the biggest effect. Then lower the number of colours or the frame rate until the file is small enough.' }],
  },
  'compress-gif': {
    title: 'Compress GIF: Make a GIF File Smaller',
    description: 'Compress a GIF online. Reduce GIF file size for email, chat and websites, free, with nothing uploaded.',
    about: ['Drop your GIF, choose a smaller size or fewer colours, and download the lighter file. It is made on your device.'],
  },
  'sharpen-image': {
    title: 'Sharpen Image Online: Photo Sharpener',
    description: 'Sharpen a blurry or soft photo online. Free image sharpener that runs in your browser.',
    about: ['A sharpener raises the contrast along edges so detail looks crisper. It helps with slightly soft photos, scans and screenshots.', 'Move the slider a little at a time. Too much makes bright halos around edges. No tool can bring back detail that the camera never captured, so very blurry pictures stay blurry.'],
    faq: [{ q: 'Can it fix a very blurry photo?', a: 'Only a little. Sharpening makes soft edges crisper, but it cannot recover detail that was never recorded.' }],
  },
  'photo-sharpener': {
    title: 'Photo Sharpener: Sharpen a Soft Photo',
    description: 'Sharpen soft photos online with a free photo sharpener. Nothing is uploaded.',
    about: ['Move the slider until the edges look crisp, then download the sharper copy. A small amount works best.'],
  },
  'image-sharpener': {
    title: 'Image Sharpener: Make Pictures Crisper',
    description: 'Sharpen a picture to bring out detail. Free and private.',
    about: ['Drop a picture, raise the sharpness a little at a time and download the result.'],
  },
  'hue-shift': {
    title: 'Change Color of Image: Hue Shift Tool',
    description: 'Change the colors of a picture online by shifting its hue. Free image color changer with a live preview.',
    about: ['Hue shifting turns every colour a set distance around the colour wheel, so red can become orange, green or blue. It is a quick way to try a new colour for a product photo, logo or illustration.', 'Move the slider and watch the preview. It changes the whole picture, so to change only one object, crop it out first and recolour it on its own.'],
    faq: [{ q: 'How do I change the color of an image?', a: 'Drop the picture, move the hue slider until the colour looks right, and download it. The whole picture shifts together.' }],
  },
  'image-color-changer': {
    title: 'Image Color Changer: Change Colors Online',
    description: 'Change the colors in a picture by shifting its hue. Free, with a live preview.',
    about: ['Move the hue slider to turn the colours of your picture into new ones, then download it.'],
  },
  'change-color-of-image': {
    title: 'Change Color of Image Online',
    description: 'Change the color of a picture with a hue slider and a live preview. Free and private.',
    about: ['Drop your picture and move the slider until you like the colour. Your picture stays on your device.'],
  },
  'color-changer': {
    title: 'Color Changer for Photos and Graphics',
    description: 'Change the colors in a photo or graphic online. Free and private.',
    about: ['Shift every colour in a picture with one slider and download the result.'],
  },
  'black-and-white-photo': {
    title: 'Black and White Photo Maker (Free)',
    description: 'Turn any picture black and white online. Free, with nothing uploaded.',
    about: ['Drop a photo and get a black and white copy right away. You can compare it with the original before you download.'],
  },
  'blur-image': {
    title: 'Blur Image Online: Add a Blur Effect',
    description: 'Blur a picture online with a free blur tool. Choose how strong the blur is. Nothing is uploaded.',
    about: ['Blur a whole picture to soften it, to make a background for text, or to hide detail. Move the slider for a stronger or lighter blur.', 'To hide only a face or a number, use the Blur and Redact tool, which blurs just the part you choose.'],
  },
  'image-blur': {
    title: 'Image Blur: Add a Blur Effect to a Picture',
    description: 'Add a blur to any picture online. Free and private.',
    about: ['Choose how strong the blur is and download the result.'],
  },
  'blur-photo': {
    title: 'Blur Photo Online',
    description: 'Blur a photo online with a strength slider. Free and private.',
    about: ['Drop a photo, set the blur and download it.'],
  },
  'image-resizer': {
    title: 'Resize Image Online: Change Size in Pixels',
    description: 'Resize an image online by pixels or percent. Free image resizer that keeps your picture on your device.',
    about: ['Type the width and height you need, or pick a percent, and download the resized picture. Keep the lock on to stop the picture from looking stretched.', 'Making a picture smaller keeps it sharp. Making it much larger can look soft. If you need a picture for a social site, the size presets for Instagram, YouTube and Facebook are on Pebblebox too.'],
    faq: [{ q: 'How do I resize an image without losing quality?', a: 'Make it smaller rather than larger, and keep the width and height locked together so the shape stays the same.' }],
  },
  'picture-resizer': {
    title: 'Picture Resizer: Resize Pictures Online',
    description: 'Resize a picture to the width and height you need. Free picture resizer.',
    about: ['Type a new size or a percent, check the preview, and download the picture.'],
  },
  'resize-picture': {
    title: 'Resize Picture Online (Free)',
    description: 'Make a picture bigger or smaller by pixels or percent. Free and private.',
    about: ['Set the new size, keep the shape locked, and download the result.'],
  },
  'downsize-image': {
    title: 'Downsize Image: Make a Picture Smaller',
    description: 'Downsize an image in pixels so it loads fast and fits upload limits. Free and private.',
    about: ['Pick a smaller width or a percent. The new size is shown before you download.'],
  },
  'image-size-changer': {
    title: 'Image Size Changer: Change Width and Height',
    description: 'Change the width and height of any picture online. Free and private.',
    about: ['Enter the size you want and download the new picture.'],
  },
  'image-compressor': {
    title: 'Image Compressor: Reduce Photo Size Online',
    description: 'Compress JPG, PNG and WebP pictures online. Reduce image file size without uploading anything.',
    about: ['This image compressor makes photos smaller in file size so they send faster and load faster. Pick WebP for the smallest files or JPG for the widest support, then lower the quality or the largest width.', 'Many sites ask for pictures under a size such as 100 KB or 1 MB. Watch the size shown for each picture and stop when it is under the limit. Everything runs on your device, so your photos stay private.'],
  },
  'photo-compressor': {
    title: 'Photo Compressor: Make Photos Smaller',
    description: 'Compress photos online without uploading them. Free photo compressor for JPG, PNG and WebP.',
    about: ['Drop your photos, choose the quality and download smaller files, one by one or as a ZIP.'],
  },
  'compress-png': {
    title: 'Compress PNG: Reduce PNG File Size',
    description: 'Make PNG pictures smaller online. For the smallest file, convert to WebP. Free and private.',
    about: ['PNG files are large because they keep every pixel. To make them smaller, lower the width, or save as WebP or JPG when you do not need see through areas.'],
  },
  'image-converter': {
    title: 'Image Converter: JPG, PNG, WebP and HEIC',
    description: 'Convert images between JPG, PNG, WebP, HEIC, AVIF and more. Free and private.',
    about: ['Switch a picture to the format a site or app asks for. Drop your picture, choose JPG, PNG or WebP, and download it.', 'Use PNG for sharp graphics and see through backgrounds, JPG for photos, and WebP for small files on the web. iPhone HEIC photos open here too.'],
  },
  'convert-to-png': {
    title: 'Convert to PNG: Change Any Picture to PNG',
    description: 'Convert JPG, WebP, HEIC and other pictures to PNG online. Free and private.',
    about: ['Drop your picture and get a PNG copy. PNG keeps every pixel as it is.'],
  },
  'png-file-converter': {
    title: 'PNG File Converter (Free, Private)',
    description: 'Convert pictures to and from PNG in your browser.',
    about: ['Pick the format you need, drop your files and download the result.'],
  },
  'photo-editor': {
    title: 'Online Photo Editor: Fix, Crop and Filter',
    description: 'Edit photos online for free. Fix light and colour, crop, turn, add a filter and hide private parts. Nothing is uploaded.',
    about: ['Fix a dull photo in a few clicks. Adjust brightness, contrast and colour, add a filter look, crop to the part you want, turn the picture, and blur out private details.', 'Your photo stays on your device, so there is no upload and no account.'],
  },
  'online-photo-editor': {
    title: 'Online Photo Editor (Free, No Upload)',
    description: 'Edit photos online with light, colour, crop and filters. Free and private.',
    about: ['Open a photo, adjust it and download the result. Nothing leaves your browser.'],
  },
  'edit-photo-online': {
    title: 'Edit Photo Online: Free Photo Editor',
    description: 'Edit a photo online without uploading it. Free and private.',
    about: ['Drop a photo, make your changes and download the new copy.'],
  },
  'photo-cropper': {
    title: 'Photo Cropper: Crop Photos Online',
    description: 'Crop a photo to the part you want. Free and private.',
    about: ['Drag to choose the area, or pick a set shape, then download the cropped photo.'],
  },
  'pictures-cropper': {
    title: 'Pictures Cropper Online',
    description: 'Crop pictures to a size or shape. Free and private.',
    about: ['Choose the crop area and download the result.'],
  },
  'social-image-sizes': {
    title: 'Instagram Photo Size and Social Image Sizes',
    description: 'Find the right image size for Instagram, Facebook, YouTube, X and LinkedIn. Free size guide.',
    about: ['Each social site wants a different picture size. A square Instagram post is 1080 by 1080 pixels, a portrait post is 1080 by 1350, and stories and reels are 1080 by 1920. A YouTube thumbnail is 1280 by 720.', 'Use the resizer pages on Pebblebox to cut a picture to the exact size.'],
    faq: [{ q: 'What size should an Instagram photo be?', a: 'Square posts are 1080 by 1080 pixels. Portrait posts are 1080 by 1350. Stories and reels are 1080 by 1920.' }],
  },
  'resize-image-1000x1000': {
    title: 'Resize Image to 1000 x 1000 Pixels',
    description: 'Resize any picture to exactly 1000 by 1000 pixels. Crop or fit, free and private.',
    about: ['A 1000 by 1000 pixel square is a common size for product photos and marketplaces. Choose crop to fill the square, or fit to keep the whole picture with padding.'],
  },
  'resize-image-1024x576': {
    title: 'Resize Image to 1024 x 576 Pixels',
    description: 'Resize any picture to 1024 by 576 pixels, a 16 by 9 shape. Free and private.',
    about: ['1024 by 576 is a 16 by 9 shape that fits video thumbnails, slides and wide banners. Crop to fill the shape, or fit to keep the whole picture.'],
  },
  'resize-image-1920x1080': {
    title: 'Resize Image to 1920 x 1080 (Full HD)',
    description: 'Resize any picture to 1920 by 1080 pixels for full HD screens. Free and private.',
    about: ['1920 by 1080 is the full HD size used for screens, slides and video frames. Crop or fit your picture to it and download.'],
  },

  // Round 3: queries seen in Search Console, Dec 22
  'credit-utilization-calculator': {
    title: 'Credit Utilization Calculator: Check Your Ratio',
    description: 'Calculate your credit utilization ratio from your balances and limits. See each card and your total, and what to pay down to reach 30 percent or 10 percent.',
    about: ['Credit utilization is the share of your available credit that you are using. Add up your card balances, divide by your total limits, and multiply by 100. For example, $1,500 owed on $5,000 of limits is 30 percent.', 'Many lenders and scoring guides suggest keeping utilization under 30 percent, and lower is usually better for your score. Utilization is one part of a credit score, along with payment history and the age of your accounts. This calculator is an estimate for planning, not credit advice, and your real score comes from the credit bureaus.', 'Enter each card, check the per card and total ratio, and see how much to pay down to reach a target. Nothing you type is uploaded.'],
    faq: [{ q: 'What is a good credit utilization ratio?', a: 'Under 30 percent is a common rule of thumb, and under 10 percent is often seen among people with the highest scores. There is no single number that every scoring model uses.' }, { q: 'Is utilization calculated per card or in total?', a: 'Both can matter. Scoring models usually look at your total across cards and also at each card, so one card near its limit can hurt even when your total is low.' }, { q: 'How do I lower my credit utilization?', a: 'Pay balances down before the statement date, ask for a higher limit, or spread spending across cards. Closing an old card can raise your ratio, because it removes available credit.' }],
  },
  'credit-usage-calculator': {
    title: 'Credit Usage Calculator (Utilization Ratio)',
    description: 'See the share of your credit limit you are using, per card and in total. Free and private.',
    about: ['Enter your balances and limits to see your usage ratio. Under 30 percent is a common target.'],
  },
  'credit-card-utilization-calculator': {
    title: 'Credit Card Utilization Calculator',
    description: 'Work out your credit card utilization from your balances and limits, per card and in total. Free and private.',
    about: ['Type each card balance and limit. The ratio updates right away, and you can see how much to pay down to reach a target.'],
  },
  'baby-age-calculator': {
    title: 'Baby Age Calculator: Age in Weeks and Months',
    description: 'Calculate your baby age in days, weeks and months from the birth date. Free baby age calculator.',
    about: ['Babies are counted in weeks at first and in months later. Enter the birth date and see the exact age in days, weeks, months and years, so you can follow milestones, checkups and vaccine dates.', 'If the baby was born early, doctors may use a corrected age that counts from the due date instead. Ask your child doctor which age to use. This tool gives the plain calendar age.'],
    faq: [{ q: 'How do I work out my baby age in weeks?', a: 'Enter the birth date. The calculator counts the days since birth and divides them into weeks and months for you.' }],
  },
  'syllable-counter': {
    title: 'Syllable Counter: Count Syllables in Words',
    description: 'Count the syllables in a word, a line or a whole text. Free syllable counter for poems, haiku and lyrics.',
    about: ['Type or paste your words and see the syllables counted for each word and in total. It is handy for haiku, poetry, songs and reading practice.', 'English has many odd spellings, so any counter can be wrong on some words. Check unusual words by saying them aloud.'],
    faq: [{ q: 'How do I count syllables in a word?', a: 'Say the word slowly and count the beats, or count the vowel sounds. The tool does this for you and shows the count per word.' }],
  },
  'text-to-favicon-generator': {
    title: 'Favicon Generator from Text or Emoji',
    description: 'Make a favicon from text or an emoji. Pick colours and download PNG and ICO files for your website. Free.',
    about: ['A favicon is the small icon shown in browser tabs. Type one or two letters or an emoji, pick the background and text colours, and download the files.', 'Use one or two letters for the clearest result, because favicons are shown very small.'],
  },
  'photo-to-pixel-art': {
    title: 'Image to Pixel Art Converter',
    description: 'Turn any image into pixel art online. Choose the pixel size and colour palette. Free, nothing uploaded.',
    about: ['Drop a picture and choose how big the pixels are. Fewer, bigger pixels give a chunky retro look. You can also limit the number of colours for a game console style.', 'Download the result as a PNG. Pictures with a clear subject and simple background look best.'],
    faq: [{ q: 'How do I convert an image to pixel art?', a: 'Drop the picture, raise the pixel size until it looks the way you want, optionally reduce the colours, and download it.' }],
  },
  'image-to-pixel-art': {
    title: 'Image to Pixel Art Converter',
    description: 'Turn any image into pixel art online. Choose pixel size and colours. Free and private.',
    about: ['Drop a picture, set the pixel size and download your pixel art.'],
  },
  'emoji-maker': {
    title: 'Image to Emoji Maker: Make Custom Emoji',
    description: 'Turn a picture into a custom emoji sized image for Slack, Discord and chats. Free and private.',
    about: ['Drop a picture, crop it to a square and download it at emoji size. Slack, Discord and most chat apps ask for small square images under a size limit.', 'Pictures with one clear subject work best, because emoji are shown very small.'],
  },
  'image-to-emoji': {
    title: 'Image to Emoji Maker',
    description: 'Turn a picture into a custom emoji sized image. Free and private.',
    about: ['Drop a picture, crop it square and download it at emoji size.'],
  },
};
