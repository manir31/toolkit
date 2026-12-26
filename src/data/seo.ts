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
    description: 'Put a line through words and paste them into Instagram, X, Discord or WhatsApp. Pick a line, slash or wavy style. Free strikethrough text generator.',
    about: [
      'Type your words and copy the style you want. The first four styles are made from special characters, like this: s̶t̶r̶i̶k̶e̶. They keep the line in apps that have no strikethrough button.',
      '**Example.** To show a sale, type the old price here, copy it with the line through it, and write the new price next to it: $̶4̶0̶ $25.',
      '**Discord, Reddit, WhatsApp and Slack** can draw the line themselves. Discord and Reddit use ~~two marks~~ on each side, and WhatsApp and Slack use ~one~. Copy those versions from the list when you post there, because they are easier for screen readers and search.',
    ],
    faq: [
      { q: 'How do I put a line through words in Instagram or X?', a: 'Type your words here, copy the first style, and paste it into your bio or post. The line is part of the characters, so it stays.' },
      { q: 'Why does the line look different on some phones?', a: 'The line is a combining character, and each device draws it with its own font. It can sit a little higher or lower.' },
      { q: 'Can I use it in Word or Google Docs?', a: 'You can, but both have their own strikethrough, which is better there. In Google Docs press Alt, Shift and 5 on Windows, or Command, Shift and X on a Mac.' },
    ],
  },
  'duplicate-word-finder': {
    title: 'Duplicate Word Finder and Repeat Word Checker',
    description: 'Find repeated words in your text. This repeat word checker marks them, counts them and removes words typed twice in a row. Nothing is uploaded.',
    about: [
      'Paste an essay, an email or a blog draft. Every repeated word is marked in your text and listed with its count, most used first. Tap a word in the list to see only that word.',
      '**Example.** In "The garden path is quiet, and the garden gate is painted green", the word garden shows with a count of 2. Common words such as the, and and is are left out until you untick the box.',
      '**Typed a word twice in a row?** Mistakes like "the the" are easy to miss when you read. The checker points them out, and one button removes the extra word.',
    ],
    faq: [
      { q: 'Does it find words typed twice in a row, like "the the"?', a: 'Yes. They show under your text, even when common words are skipped. Press Remove the doubles to keep one of each.' },
      { q: 'How many repeats are too many?', a: 'It depends on the word. Small words repeat a lot in normal writing. For a strong verb or adjective, more than two or three in a short piece is worth changing.' },
      { q: 'Can I remove duplicate lines instead?', a: 'Yes, with the Remove Duplicate Lines tool on Pebblebox. This page looks at single words.' },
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
    description: 'Paste a hex string and read it as text. Handles spaces, 0x and \\x, with UTF 8, UTF 16 and Windows 1252. Free hex to text converter.',
    about: [
      'Hexadecimal, or hex, writes each byte as two digits from 0 to 9 and A to F. Paste your hex and the text appears as you type.',
      '**Example.** 48 65 6C 6C 6F is the word Hello. 48 is H, 65 is e, 6C is l and 6F is o. You can also paste it as 48656C6C6F, 0x48 0x65 or \\x48\\x65.',
      '**If the result looks wrong,** try another text encoding. Text from older Windows programs is often Windows 1252, and some programs save text as UTF 16, which puts 00 beside each English letter. If no encoding helps, the hex is probably a file or a number and not text.',
    ],
    faq: [
      { q: 'How do I decode a hex string to letters?', a: 'Paste the hex into the box and the readable text appears. In plain English text each pair of digits is one letter, so 41 is A and 61 is a.' },
      { q: 'Why does it say a digit is missing?', a: 'Hex comes in pairs. If you have an odd number of digits, one was lost or added when you copied it. Check the start and the end of the string first.' },
      { q: 'Does it support accents and emoji?', a: 'Yes. Those take more than one byte in UTF 8, so they use more than one pair of hex digits. For example, C3 A9 is é.' },
    ],
  },
  'morse-code': {
    title: 'Morse Code Translator: Morse Code to Text',
    description: 'Translate Morse code to text and text to Morse code. Free, private, and it works both ways in your browser.',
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
      'Type your words, scramble them, and copy the result. Tick the option to keep the first and last letters if you want the text to stay readable. If you want to solve a scramble instead, try the Anagram Solver.',
    ],
  },
  'shuffle-letters': {
    title: 'Shuffle Letters in Words (Free Letter Mixer)',
    description: 'Shuffle the letters in your words and mix them in a random order. Free and private.',
    about: ['Type or paste your words and the letters inside each word are mixed in a random order. You can keep the first and last letters in place so the text stays easy to read.'],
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
    description: 'Format and tidy Markdown online. Fix heading spacing, bullet marks and blank lines, free and in your browser.',
    about: [
      'This Markdown formatter adds missing spaces and blank lines around headings, uses one bullet mark for every list, and removes extra blank lines and trailing spaces, so your notes and README files stay consistent.',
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
    title: 'Stock Profit Calculator With Break Even Price',
    description: 'Free stock profit calculator. See profit or loss after fees and tax, your return, the break even price and the price for the return you want.',
    about: [
      'Type your shares, the price you paid and the price you sold at, or plan to sell at. Fees can be a fixed amount or a percent of the trade.',
      '**Example.** You buy 100 shares at $25 and pay a $5 fee, so $2,505 goes in. You sell at $32 and pay another $5, so $3,195 comes back. That is a profit of $690, or a return of 27.54 percent. Your break even price was $25.10, because the shares had to cover both fees.',
      'Tax rates depend on your country, your income and how long you held the shares, so type the rate that fits you. This is simple arithmetic, not financial advice.',
    ],
    faq: [
      { q: 'How do I calculate profit on a stock?', a: 'Multiply the sell price by your shares and take off the sell fee. Then subtract what you paid for the shares, with the buy fee. Divide by what you paid to get the return as a percent.' },
      { q: 'What is the break even price?', a: 'It is the sell price where you neither gain nor lose after fees. Add what you paid, the buy fee and the sell fee, then divide by the number of shares.' },
      { q: 'How do I use it for more than one buy?', a: 'Add up what you paid for all the shares and divide by the number of shares to get your average price. Type that as the buy price.' },
      { q: 'Does it include dividends?', a: 'No. It looks at the buy price, the sell price, fees and tax only.' },
    ],
  },
  'instagram-post-resizer': {
    title: 'Instagram Post Resizer: 4:5, 3:4 and Square',
    description: 'Resize photos for Instagram: portrait 1080 x 1350, 3:4, square, landscape or story. Crop, or keep the whole photo on a blurred background.',
    about: [
      'Pick the size, drop in one photo or many, and download them ready to post. You can crop the photo to fill the shape, or keep all of it on a colour or a blurred copy of itself.',
      '**Which size should I pick?** Portrait 4:5 is 1080 by 1350 pixels and takes more room in the feed than a square. Tall portrait 3:4 is 1080 by 1440. Square is 1080 by 1080. Landscape is 1080 by 566. Stories and reels are 1080 by 1920.',
      '**Example.** A phone photo of 3024 by 4032 pixels is already 3:4, so the tall portrait size keeps all of it. In a square, a quarter of the photo is cut off, and you choose whether to keep the top, the middle or the bottom.',
    ],
    faq: [
      { q: 'What size should an Instagram post be?', a: 'Instagram posts are 1080 pixels wide. The usual heights are 1350 for portrait, 1440 for tall portrait, 1080 for square and 566 for landscape.' },
      { q: 'How do I post a whole photo without cropping?', a: 'Choose to fit the whole picture on a blurred copy or on a colour. The photo stays complete and the empty space is filled.' },
      { q: 'Can I resize many photos at once?', a: 'Yes. Drop them all in together, then use Download all to get one ZIP file.' },
    ],
  },
  'make-square-image': {
    title: 'Make Image Square Without Cropping',
    description: 'Make any photo square online. Fill the sides with a solid color or a blurred copy, so nothing is cropped. Free and private.',
    about: [
      'Turn a wide or tall picture into a square. The whole picture stays in view, and the empty sides are filled with a solid colour or a blurred copy of the picture. If you want to cut the edges instead, use the Image Cropper with the square shape.',
      'Choose the size, check the preview and download. Your picture stays on your device.',
    ],
  },
  'image-to-square': {
    title: 'Image to Square: Make a Photo Square',
    description: 'Make any picture square without cropping it. Free and private.',
    about: ['Your whole photo stays in view, and the sides are filled with a colour or a blurred copy of the picture.'],
  },
  'mirror-image': {
    title: 'Mirror Image Tool: Flip a Photo Online',
    description: 'Flip a picture left to right, or mirror one half onto the other. Free mirror image tool that runs in your browser.',
    about: ['Flip a photo to its mirror image in one click. Use it to fix selfie photos that look reversed, or for symmetry effects. Download the new copy and keep the original.'],
  },
  'hex-to-hsl-converter': {
    title: 'HEX to HSL Color Converter',
    description: 'Convert a HEX color code to HSL, RGB and more. Free color converter with a live preview.',
    about: [
      'HEX codes such as #3366FF describe a colour for the web. HSL describes the same colour as hue, saturation and lightness, which is easier to adjust by hand.',
      'Type or paste a HEX code to see its HSL value and a preview. Copy the value and paste it into your stylesheet.',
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
      'Type your message, pick a style and copy it into Discord.',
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
    about: ['Drop a photo and get a black and white copy right away. Lower the strength if you want to keep a little colour.'],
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
    description: 'Convert images to JPG, PNG, WebP or AVIF. Opens iPhone HEIC photos and GIFs too. Free and private.',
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
    about: ['Each social site wants a different picture size. A square Instagram post is 1080 by 1080 pixels, a portrait post is 1080 by 1350, and stories and reels are 1080 by 1920. A YouTube thumbnail is 1280 by 720.', 'Drop your picture here, pick a size, and download it cut to the exact pixels.'],
    faq: [{ q: 'What size should an Instagram photo be?', a: 'Square posts are 1080 by 1080 pixels. Portrait posts are 1080 by 1350. Stories and reels are 1080 by 1920.' }],
  },
  'resize-image-1000x1000': {
    title: 'Resize Image to 1000 x 1000 Pixels',
    description: 'Resize any picture to exactly 1000 by 1000 pixels. Crop or fit, free and private.',
    about: [
      'A 1000 by 1000 pixel square is a common size for product photos, marketplace listings and square posts. Drop one picture or many and each one comes out at exactly 1000 by 1000.',
      '**If your picture is not square,** choose Fill the whole space and crop the edges to cut it to a square, or Fit the whole picture to keep all of it and fill the sides with a colour or a blurred copy. Pick which part to keep when you crop: the middle, the top or left, or the bottom or right.',
      '**Example.** A 4000 by 3000 photo is cut to a 3000 by 3000 square and shrunk to 1000 by 1000. A small 600 by 600 picture is made bigger, which can look soft, so start from the largest original you have.',
    ],
    faq: [
      { q: 'How do I make an image exactly 1000 x 1000 pixels?', a: 'Drop the picture on the box, choose crop or fit, and download. The result is always 1000 by 1000 pixels.' },
      { q: 'Does the picture get squashed?', a: 'No. It is cropped or fitted, never stretched, so people and objects keep their shape.' },
      { q: 'Which file type should I save?', a: 'JPG is smallest for photos. Choose PNG for logos and drawings with sharp edges, or WebP for a small file that most sites accept.' },
    ],
  },
  'resize-image-1024x576': {
    title: 'Resize Image to 1024 x 576 Pixels',
    description: 'Resize any picture to 1024 by 576 pixels, a 16 by 9 shape. Free and private.',
    about: [
      '1024 by 576 pixels is a 16 by 9 shape, the same shape as a video screen. It suits video thumbnails, slide pictures and wide blog headers. Drop one picture or many and each one comes out at exactly 1024 by 576.',
      '**If the shape is different,** crop the edges to fill the frame, or fit the whole picture and fill the rest with a colour or a blurred copy of it.',
      '**Looking for a YouTube banner size?** YouTube asks for 2560 by 1440 pixels for a channel banner, so 1024 by 576 is too small for it. Use the YouTube Banner Resizer on Pebblebox for that.',
    ],
    faq: [
      { q: 'What is 1024 x 576 in aspect ratio?', a: 'It is 16 by 9, the shape of most video screens and the same shape as 1280 by 720 and 1920 by 1080.' },
      { q: 'Can I use 1024 x 576 for a YouTube thumbnail?', a: 'It has the right shape, but YouTube recommends 1280 by 720. Use the YouTube Thumbnail Resizer for that size.' },
      { q: 'Are my pictures uploaded?', a: 'No. They are resized on your device.' },
    ],
  },
  'resize-image-1920x1080': {
    title: 'Resize Image to 1920 x 1080 (Full HD)',
    description: 'Resize any picture to 1920 by 1080 pixels for full HD screens. Free and private.',
    about: ['1920 by 1080 is the full HD size used for screens, slides and video frames. Crop or fit your picture to it and download.'],
  },

  // Round 3: queries seen in Search Console, Dec 22
  'credit-utilization-calculator': {
    title: 'Credit Utilization Calculator: Per Card and Total',
    description: 'Free credit utilization calculator. Add each card, see your ratio per card and in total, and how much to pay to get under 30, 10 or 5 percent.',
    about: [
      'Credit utilization is the share of your available credit that you are using. Add up your card balances, divide by your total limits, and multiply by 100.',
      '**Example with two cards.** Card 1 has a balance of $1,800 on a $4,000 limit, which is 45 percent. Card 2 has $700 on a $6,000 limit, which is 11.7 percent. Together that is $2,500 of $10,000, or 25 percent. The total looks fine, but Card 1 is over 30 percent on its own. Paying $600 on Card 1 brings it to 30 percent.',
      'A common guide is to stay under 30 percent, and lower is usually better. This calculator is for planning and is not credit advice. Your real score comes from the credit bureaus. Nothing you type is uploaded.',
    ],
    faq: [
      { q: 'What is a good credit utilization ratio?', a: 'Under 30 percent is a common rule of thumb, and people with the highest scores often use under 10 percent. There is no single number that every scoring model uses.' },
      { q: 'Is utilization counted per card or in total?', a: 'Both can matter. Scoring models usually look at your total and also at each card, so one card near its limit can hurt even when your total is low. This tool shows both.' },
      { q: 'How much should I pay to get under 30 percent?', a: 'Multiply your limit by 0.3 and subtract that from your balance. On a $4,000 limit you can owe $1,200, so a balance of $1,800 needs a payment of $600. The calculator does this for each card.' },
      { q: 'How do I lower my credit utilization?', a: 'Pay balances down before the statement date, ask for a higher limit, or spread spending across cards. Closing an old card can raise your ratio, because it removes available credit.' },
    ],
  },
  'credit-usage-calculator': {
    title: 'Credit Usage Calculator (Utilization Ratio)',
    description: 'See the share of your credit limit you are using and what to pay down to reach 30 percent. Free and private.',
    about: ['Enter your balances and limits to see your usage ratio. Under 30 percent is a common target.'],
  },
  'credit-card-utilization-calculator': {
    title: 'Credit Card Utilization Calculator',
    description: 'Work out your credit card utilization from your balances and limits. Free and private.',
    about: ['Type your total card balances and limits, or the figures for one card. The ratio updates right away, and you can see how much to pay down to reach 30 percent.'],
  },
  'baby-age-calculator': {
    title: 'Baby Age Calculator: Weeks, Months, Corrected',
    description: 'Find your baby age in months, weeks and days from the birth date. Add the due date for the corrected age of a baby born early. Free and private.',
    about: [
      'Babies are counted in weeks at first and in months later. Pick the birth date and you get the age in all three ways: months, weeks and days. Change the second date to see the age on another day, such as the next checkup.',
      '**Example.** A baby born on March 10 is 3 months and 5 days old on June 15. That is 13 weeks and 6 days, or 97 days.',
      '**Born early?** Add the due date to see the corrected age, which counts from the due date and not the birth date. A baby born 6 weeks early who is 20 weeks old has a corrected age of 14 weeks. Ask your child doctor which age to use for milestones and feeding.',
    ],
    faq: [
      { q: 'How do I work out my baby age in weeks?', a: 'Count the days since birth and divide by 7. This tool does it for you and shows the days left over, such as 13 weeks 6 days.' },
      { q: 'What is corrected age?', a: 'It is the age counted from the due date, used for babies born early. Take the age in weeks and subtract the number of weeks the baby was early.' },
      { q: 'Why is 4 weeks not the same as 1 month?', a: 'Most months have 30 or 31 days, and 4 weeks is 28 days. So a baby of 12 weeks is not quite 3 months old. This tool counts months by the calendar, from the birth day to the same day of the next month.' },
    ],
  },
  'syllable-counter': {
    title: 'Syllable Counter for Words, Haiku and Lyrics',
    description: 'Count syllables per word, per line and in total. Check a haiku for 5 7 5, and tap any word to fix its count. Free syllable counter.',
    about: [
      'Type a word, a poem or a verse. You see the total, the count for each line, and the count for every word.',
      '**Haiku example.** Rain taps the window (5), A kettle hums in the dark (7), Morning finds my cup (5). Pick the haiku pattern and the tool tells you which line is off and by how much.',
      'Counts for common words come from the CMU Pronouncing Dictionary, a list of how American English words are said. Rarer words and names use spelling rules, so they can be wrong. Some words also have two right answers: fire can be one beat or two. Tap a word to change its count, and the totals follow.',
    ],
    faq: [
      { q: 'How do I count syllables in a word?', a: 'Say the word slowly and count the beats, or count the vowel sounds. Water has two: wa and ter. Beautiful has three: beau, ti and ful.' },
      { q: 'How many syllables are in a haiku?', a: 'A haiku in English usually has 17 syllables in three lines: 5, then 7, then 5.' },
      { q: 'Does it work for other languages?', a: 'No. The counts are made for English words written with the letters A to Z.' },
    ],
  },
  'text-to-favicon-generator': {
    title: 'Favicon Generator from Text or Emoji',
    description: 'Make a favicon from text or an emoji. Pick the colours and shape, then copy the SVG icon and the link tag for your website. Free.',
    about: ['A favicon is the small icon shown in browser tabs. Type one or two letters or an emoji, pick the colours and shape, and copy the SVG icon with the link tag that goes in the head of your page. If you need ICO and PNG files as well, use the Favicon Generator on Pebblebox.', 'Use one or two letters for the clearest result, because favicons are shown very small.'],
  },
  'photo-to-pixel-art': {
    title: 'Image to Pixel Art Converter',
    description: 'Turn any image into pixel art online. Choose the pixel size and the number of colour levels. Free, nothing uploaded.',
    about: ['Drop a picture and choose how big the pixels are. Fewer, bigger pixels give a chunky retro look. You can also limit the number of colours for a game console style.', 'Download the result as a PNG. Pictures with a clear subject and simple background look best.'],
    faq: [{ q: 'How do I convert an image to pixel art?', a: 'Drop the picture, raise the pixel size until it looks the way you want, optionally lower the colour levels, and download it.' }],
  },
  'image-to-pixel-art': {
    title: 'Image to Pixel Art Converter',
    description: 'Turn any image into pixel art online. Choose pixel size and colours. Free and private.',
    about: ['Drop a picture, set the pixel size and download your pixel art.'],
  },
  'emoji-maker': {
    title: 'Image to Emoji Maker: Make Custom Emoji',
    description: 'Turn a picture into a custom emoji sized image for Slack, Discord and chats. Free and private.',
    about: ['Drop a picture and it is cut to a circle and saved as a small PNG. Pick 128 pixels for chat emoji, or 64, 256 or 512 pixels for other uses. The corners stay see through.', 'Pictures with one clear subject work best, because emoji are shown very small.'],
  },
  'image-to-emoji': {
    title: 'Image to Emoji Maker',
    description: 'Turn a picture into a custom emoji sized image. Free and private.',
    about: ['Drop a picture, pick a size and download a round PNG emoji.'],
  },

  // Main tools that Google crawled but did not index (Search Console, Dec 22).
  'word-counter': {
    title: 'Word Counter: Count Words and Characters',
    description: 'Count words, characters, sentences and paragraphs as you type. See reading time, reading level and top keywords. Free word counter, nothing uploaded.',
    about: [
      'Paste an essay, a post or an email and the numbers update right away: words, characters with and without spaces, sentences, paragraphs, reading time and speaking time.',
      'Set a writing goal to see how close you are to a word limit. The platform limits show how many characters you have left for an X post, a meta description, a Threads post, an Instagram caption and a LinkedIn post.',
      'Turn on the highlights to mark long sentences and words ending in ly. The reading level is a school grade estimate, and the keyword list shows which words and phrases you use most.',
    ],
    faq: [
      { q: 'What is a good reading level?', a: 'For the general public, grade 6 to 9 is easy for most readers. Shorter sentences and simpler words bring the grade down.' },
      { q: 'Why is the count different from Word or Google Docs?', a: 'Each program splits numbers, symbols and links in its own way, so totals can differ by a few words. For a strict limit, count with the same program your reader will use.' },
    ],
  },
  'character-counter': {
    title: 'Character Counter With and Without Spaces',
    description: 'Count characters with and without spaces, plus letters, digits, lines and bytes. Free online character counter that updates as you type.',
    about: [
      'Many forms and social sites limit characters, not words. Paste your text to see the total with spaces and without spaces, along with letters, digits, spaces, lines and bytes.',
      'The byte count matters for databases and text messages, because an accented letter or an emoji can take more than one byte. To see words, reading time and social limits as well, use the Word Counter.',
    ],
    faq: [
      { q: 'Do spaces count as characters?', a: 'Usually yes. Most limits on forms and social sites count spaces, so use the total with spaces unless the rules say otherwise.' },
      { q: 'How many characters does an emoji use?', a: 'A simple emoji counts as one character here, but some are built from several parts and count as more. The bytes line shows how much space it really takes.' },
    ],
  },
  'case-converter': {
    title: 'Case Converter: Upper, Lower and Title Case',
    description: 'Change text to upper case, lower case, title case, sentence case, camelCase or snake_case. Free case converter with copy and download.',
    about: [
      'Typed a paragraph with caps lock on? Paste it here and switch it to sentence case, title case, lower case or upper case without typing it again.',
      'Developers can turn a phrase into camelCase, PascalCase, snake_case, kebab case, dot case or path case. There is also an option to clean up extra spaces and blank lines, and one to keep small words lower in titles.',
    ],
    faq: [
      { q: 'What is the difference between title case and sentence case?', a: 'Title case starts the main words with a capital letter, as in The Best Way to Learn. Sentence case only capitalizes the first word of each sentence, as in The best way to learn.' },
      { q: 'How do I fix text typed in all caps?', a: 'Paste it in the box and choose sentence case. Then check names and places, because a converter cannot know which words are proper nouns.' },
    ],
  },
  'qr-code-generator': {
    title: 'Free QR Code Generator With Logo, No Sign Up',
    description: 'Make a QR code for a link, WiFi, contact card, email or phone. Add a logo, colors and a frame, then download PNG or SVG. No sign up and no expiry.',
    about: [
      'Choose what the code should do: open a link, join a WiFi network, save a contact, start an email or text message, call a number or open a place on a map.',
      'Change the colors and dot shapes, add your logo in the center, and put a label such as Scan me around it. Download a PNG up to 2048 pixels for screens, or an SVG that stays sharp at any print size.',
      'Test the code with your own phone before you print it. Dark dots on a light background scan best.',
    ],
    faq: [
      { q: 'How big should a printed QR code be?', a: 'About 2 cm or 0.8 inch wide is a common minimum for something held in the hand. For a poster, a common rule is one tenth of the scanning distance.' },
      { q: 'Can I change the link after printing?', a: 'No. The link is stored inside the code itself. If the page may move, point the code at an address you control so you can redirect it later.' },
    ],
  },
  'json-formatter': {
    title: 'JSON Formatter and Validator Online',
    description: 'Format, validate, minify and repair JSON in your browser. View it as a tree, sort keys, and convert to CSV, YAML or TypeScript. Nothing is uploaded.',
    about: [
      'Paste messy or minified JSON and press Format to make it readable, with 2 spaces, 4 spaces or tabs. If something is wrong, the message points to the line and column where possible.',
      'Repair fixes the usual slips: comments, trailing commas, single quotes and names without quotes. The tree view lets you open and close each level of a large response.',
      'API responses often hold private data. The formatting happens on your device, so the text is not sent to a server.',
    ],
    faq: [
      { q: 'What is the difference between formatting and minifying JSON?', a: 'Formatting adds line breaks and spaces so people can read it. Minifying removes them so the file is smaller. The data is the same.' },
      { q: 'Can JSON have comments?', a: 'No, the JSON standard does not allow comments. Use Repair to strip them out before you send the data to a strict parser.' },
    ],
  },
  'password-generator': {
    title: 'Strong Password Generator: Random and Private',
    description: 'Create strong random passwords, passphrases and PINs in your browser. Set length, symbols and numbers, and see the strength. Nothing is stored.',
    about: [
      'Pick Password for a random mix of characters, Passphrase for a few random words that are easier to type, or PIN for digits only. The strength and the estimated time to crack it update with each change.',
      'Use a different password for every account and keep them in a password manager. If one site leaks, your other accounts stay safe.',
      'You can make up to 50 at once, leave out characters that look alike, and set how many numbers and symbols each one must have.',
    ],
    faq: [
      { q: 'Is a passphrase better than a password?', a: 'A passphrase of five or more random words is strong and easier to remember. A long random password is just as good when a password manager types it for you.' },
    ],
  },
  'percentage-calculator': {
    title: 'Percentage Calculator: Percent Of and Change',
    description: 'Work out a percent of a number, percent change, percent off and more. Free percentage calculator with answers as you type.',
    about: [
      'Five common questions are on one page: what is a percent of a number, one number is what percent of another, percent change, adding or subtracting a percent, and finding the whole from a part.',
      'To find a percent of a number, multiply and divide by 100. For example, 15 percent of 80 is 80 times 15 divided by 100, which is 12.',
      'To find percent change, subtract the old number from the new one, divide by the old number and multiply by 100. Going from 50 to 60 is a 20 percent rise.',
    ],
    faq: [
      { q: 'How do I calculate a discount?', a: 'Use Add or subtract and choose Subtract. For example, 25 percent off 60 is 45.' },
      { q: 'Why is a 50 percent drop not undone by a 50 percent rise?', a: 'Each percent uses a different starting number. 100 drops to 50, and half of 50 is 25, so you only get back to 75.' },
    ],
  },
  'bmi-calculator': {
    title: 'BMI Calculator for Adults: Metric and US Units',
    description: 'Calculate your body mass index in feet and pounds or cm and kg. See your BMI range and the healthy weight range for your height. Free and private.',
    about: [
      'Body mass index compares your weight with your height. In metric units it is kilograms divided by height in meters, squared. In US units it is pounds times 703, divided by height in inches, squared.',
      'For adults, under 18.5 is underweight, 18.5 to 24.9 is a healthy weight, 25 to 29.9 is overweight, and 30 or more is obesity. The calculator also shows the healthy weight range for your height.',
      'BMI is a quick screening number. It cannot tell muscle from fat, and it is not meant for children or pregnancy. A doctor can look at the full picture.',
    ],
    faq: [
      { q: 'Is BMI the same for men and women?', a: 'Yes, the adult formula and ranges are the same for both. Body fat at the same BMI can still differ between people.' },
    ],
  },
  'jpg-to-pdf': {
    title: 'JPG to PDF Converter: Images Into One PDF',
    description: 'Convert JPG and other pictures to one PDF. Drag to reorder pages, set paper size and margins, and download. Free, with nothing uploaded.',
    about: [
      'Drop in photos, scans or screenshots and each one becomes a page. Drag the pages into order, turn the ones that are sideways, and download a single PDF.',
      'Choose US Letter or A4 for printing, or make each page the same shape as its picture. If the PDF must stay under an upload limit, lower the picture quality.',
      'Receipts, forms and ID photos are often private, so the PDF is made on your device and the pictures are not uploaded.',
    ],
    faq: [
      { q: 'How do I make the PDF smaller?', a: 'Set the picture quality to High or Smaller file before you download. If it is still too big, run the result through Compress PDF.' },
    ],
  },
  'image-cropper': {
    title: 'Crop Image Online: Free Image Cropper',
    description: 'Crop a picture online to a free shape, square, circle, 16:9 or exact pixels. Turn, flip and download as PNG, JPG or WebP. Nothing uploaded.',
    about: [
      'Drag a box over the part you want to keep, or pick a set shape such as square, 4:3, 16:9 or 9:16. You can also type the exact width and height in pixels.',
      'Add a circle or rounded mask for a profile photo. Save those as PNG so the corners stay see through, because JPG cannot hold see through areas.',
    ],
    faq: [
      { q: 'Does cropping lower the quality?', a: 'The part you keep has the same pixels as before. Save as PNG to keep every pixel, or as JPG or WebP for a smaller file.' },
      { q: 'How do I crop a picture into a circle?', a: 'Choose the square shape, set the mask to Circle, place the box over the subject, and save it as a PNG.' },
    ],
  },
  'favicon-generator': {
    title: 'Favicon Generator: ICO, PNG and SVG Icons',
    description: 'Make a favicon from a letter, emoji or picture. Download favicon.ico and every PNG size as a ZIP, with the HTML code ready to paste. Free.',
    about: [
      'A favicon is the small icon in a browser tab, a bookmark or a phone home screen. Make one from letters, an emoji or your own picture, and see how it looks in each of those places before you download.',
      'The ZIP holds favicon.ico and the PNG sizes for tabs, iPhone and Android home screens. Put the files in the main folder of your site and paste the HTML code into the head of your pages.',
    ],
    faq: [
      { q: 'What size should a favicon be?', a: 'Browser tabs use 16 and 32 pixels, the iPhone home screen uses 180, and Android uses 192 and 512. The download includes all of them.' },
      { q: 'Why is my new favicon not showing?', a: 'Browsers keep old icons for a long time. Open the site in a private window or clear the cache, and check that the file opens at /favicon.ico on your site.' },
    ],
  },
  'unit-converter': {
    title: 'Unit Converter: Length, Weight, Temperature',
    description: 'Convert length, weight, temperature, volume, area, speed, time and digital storage. Free unit converter with metric and US units.',
    about: [
      'Pick what you are measuring, type a value and choose the two units. Type in either box and the other one updates, and the full list shows the same value in every unit.',
      'Some handy ones to remember: 1 inch is 2.54 cm, 1 mile is about 1.609 km, 1 kilogram is about 2.205 pounds, and 1 US gallon is about 3.785 liters.',
      'Temperature works differently because the scales start at different points. To turn Celsius into Fahrenheit, multiply by 9, divide by 5 and add 32.',
    ],
    faq: [
      { q: 'Why does my 1 TB drive show less space?', a: 'Drive makers count 1 TB as 1,000 billion bytes. Some computers count in steps of 1,024 instead, so the same drive shows as about 931 GB.' },
    ],
  },
  'loan-calculator': {
    title: 'Loan Calculator With Extra Payments',
    description: 'Work out your monthly loan payment, total interest and payoff date. Add extra payments, compare two loans and download the schedule. Free.',
    about: [
      'Enter the amount, the yearly rate and the term to see the monthly payment, the total interest and how long it takes to pay off. The schedule shows how much of each payment goes to interest and how much to the loan itself.',
      'Add an extra amount every month, or a single extra payment, to see how much interest it saves. For example, $20,000 at 7 percent over 5 years is about $396 a month and about $3,761 in interest.',
      'Use the comparison to test a different rate or term. A longer term lowers the monthly payment but raises the total interest.',
    ],
    faq: [
      { q: 'Do extra payments always save money?', a: 'They usually cut interest, because the balance falls faster. Check your contract first, since some lenders charge a fee for paying early.' },
    ],
  },
  'compound-interest': {
    title: 'Compound Interest: See How Your Money Grows',
    description: 'See how compound interest grows a starting amount and monthly deposits over the years, with a chart and a yearly table. Free and private.',
    about: [
      'Compound interest is interest earned on earlier interest. The longer the money stays in, the bigger that part gets. Change the years in the tool and watch the interest part of the chart grow faster than your deposits.',
    ],
  },
  'compound-interest-calculator': {
    title: 'Compound Interest Calculator With Deposits',
    description: 'See how savings grow with compound interest. Add monthly deposits, choose daily, monthly or yearly compounding, and adjust for inflation. Free.',
    about: [
      'Compound interest means you earn interest on your interest. Enter a starting amount, a yearly rate and the years, and add a monthly deposit if you plan to keep saving.',
      'For example, $1,000 at 5 percent, compounded yearly, grows to about $1,629 after 10 years with no deposits. The chart splits the balance into your starting amount, your deposits and the interest.',
      'Turn on inflation to see the result in the value of money today. Real returns go up and down, so treat this as an estimate and not a promise or financial advice.',
    ],
    faq: [
      { q: 'What is the compound interest formula?', a: 'A = P (1 + r / n) to the power of n times t. P is the starting amount, r is the yearly rate as a decimal, n is how many times a year interest is added, and t is the number of years.' },
      { q: 'What is the rule of 72?', a: 'Divide 72 by the yearly rate to estimate how many years it takes to double your money. At 6 percent that is about 12 years.' },
    ],
  },
  'invoice-generator': {
    title: 'Free Invoice Generator: Make a PDF Invoice',
    description: 'Create an invoice and download it as a PDF. Add your logo, items, tax and discount in your currency. Free invoice maker with no sign up.',
    about: [
      'Fill in your details, your client and the items, and the total adds up for you. Pick one of three looks, add a logo and an accent color, and choose A4 or US Letter paper.',
      'A clear invoice has an invoice number, the issue date, the due date, what you did, the price of each item, any tax, and how to pay you. Use a new number for each invoice so you can find it later.',
      'Rules for tax invoices differ by country and state, so check what yours must show.',
    ],
    faq: [
      { q: 'Do I need a company to send an invoice?', a: 'In many places a freelancer can invoice under their own name. Local rules on tax numbers and registration vary, so check them where you live.' },
    ],
  },
  base64: {
    title: 'Base64 Encode and Decode Online',
    description: 'Encode text to Base64 or decode Base64 to text in your browser. Supports emoji, URL safe Base64 and line wrapping. Free and private.',
    about: [
      'Base64 writes any data using 64 plain characters, so it can travel through places that only accept text, such as email, JSON and data links. For example, Hello becomes SGVsbG8=.',
      'Paste your text and press Encode, or paste a Base64 string and press Decode. The URL safe option swaps the plus and slash signs for characters that are safe in a web address.',
      'Base64 is not encryption. Anyone can decode it, so never use it to hide a password. The encoded text is also about a third larger than the original.',
    ],
    faq: [
      { q: 'What does the equals sign at the end of Base64 mean?', a: 'It is padding. Base64 works in groups of four characters, and one or two equals signs fill the last group when the data does not divide evenly.' },
    ],
  },
  'regex-tester': {
    title: 'Regex Tester Online: Test and Explain Patterns',
    description: 'Test a regular expression with live highlights, groups and replace. Get a plain explanation and copy it as JavaScript, Python or Go. Free.',
    about: [
      'Type a pattern and some test text, and every match lights up as you type. Open the match details to see the position and the groups of each match, or switch to Replace to try a substitution.',
      'If a pattern looks like noise, read the explanation, which goes through it in plain words. You can also start from a ready made pattern, such as an email address, and change it.',
      'The tester runs JavaScript regular expressions. Most basic patterns work the same in Python and Go, but Go does not support lookaheads or backreferences.',
    ],
    faq: [
      { q: 'Why does my regex only find the first match?', a: 'Tick the g flag. Without it, the search stops after the first match.' },
    ],
  },
  'csv-to-json': {
    title: 'CSV to JSON Converter Online',
    description: 'Convert CSV, TSV or Excel files to JSON in your browser. Pick an array of objects, keyed, 2D array or NDJSON. Free, with nothing uploaded.',
    about: [
      'Paste CSV or drop a CSV, TSV or .xlsx file. The separator is found for you, and a table view lets you check the columns before you copy the JSON.',
      'By default each row becomes an object that uses the header names. You can also key the rows by the first column, get a plain 2D array, or save NDJSON with one record on each line.',
      'Values that start with a zero, such as the ZIP code 02134, stay as text so the zero is not lost. Turn off real numbers if you want every value kept as text.',
    ],
    faq: [
      { q: 'What happens to commas inside a value?', a: 'They are kept, as long as the value is in double quotes, such as "Boston, MA". That is the normal way to write them in a CSV file.' },
    ],
  },
  'remove-background': {
    title: 'Remove Background From Image, Free and Private',
    description: 'Remove the background from a photo with AI that runs in your browser. Touch up the edges and download a PNG with no upload and no sign up.',
    about: [
      'Drop a photo of a person, pet or product and the AI finds the main subject and removes the rest. Keep the background see through, or fill it with white, black or a color.',
      'For logos and drawings on a plain background, the color key often works better. Pick the color to remove and adjust how close a shade must be.',
      'The first run downloads an AI model of about 44 MB, and your browser keeps it for next time. Your photo stays on your device.',
    ],
    faq: [
      { q: 'How do I get cleaner edges?', a: 'Start with a sharp photo where the subject stands out from the background. Then use Touch up to erase leftovers or bring back missing parts.' },
      { q: 'Why is my result white instead of see through?', a: 'The PNG keeps the see through area, but some apps show it as white or black. Saving it again as a JPG also removes it, because JPG cannot be see through.' },
    ],
  },
  'video-compressor': {
    title: 'Video Compressor: Make a Video File Smaller',
    description: 'Compress a video online to fit Discord, WhatsApp or email. Pick a quality or a target size in MB. Runs on your device, with no upload.',
    about: [
      'Choose a preset for Discord, WhatsApp or email, or type your own target size in MB. You can also lower the resolution or remove the sound to save more.',
      'Resolution and length matter most. A long 1080p clip squeezed into 10 MB will look blurry, so trim it first or drop it to 720p or 480p.',
      'Compare before and after, then download. The video stays on your device, so the speed depends on your computer or phone.',
    ],
    faq: [
      { q: 'How do I make a video small enough for email?', a: 'Pick the Email 25 MB preset. Some mail services have a lower limit, so if it bounces, set a smaller target size.' },
    ],
  },
  'passphrase-generator': {
    title: 'Passphrase Generator: Strong and Easy to Type',
    description: 'Make a strong passphrase from random words. Choose the number of words, short words, separators and a number. Made in your browser, never sent.',
    about: [
      'A passphrase is a password made of random words. It is long, so it is hard to guess, and it is easier to remember and type than a mix of symbols.',
      '**How strong is it?** The words come from the EFF long list of 7,776 words. Each random word adds about 12.9 bits, so 4 words give about 52 bits, 5 give about 65 and 6 give about 78. The page shows the bits and how long guessing could take.',
      '**Tip.** Use the words as they come. A phrase you make up, or a line from a song, is much easier to guess than random words. A passphrase is a good fit for the master password of a password manager or for your computer login.',
    ],
    faq: [
      { q: 'How many words should a passphrase have?', a: 'Five random words is a strong default. Use six or more for a password manager or for disk encryption.' },
      { q: 'Are shorter words weaker?', a: 'A little, because there are fewer of them to pick from. The bits on the page change when you pick shorter words, so add a word if the number drops too low.' },
      { q: 'Is a passphrase better than a password?', a: 'A random password of the same strength is shorter, but a passphrase is easier to remember and type. For logins saved in a password manager, a random password is fine.' },
    ],
  },
  'gif-speed-changer': {
    title: 'GIF Speed Changer: Speed Up or Slow Down',
    description: 'Make a GIF faster or slower and see it right away. Pick a speed or set the length in seconds. No quality loss, nothing uploaded.',
    about: [
      'Choose a GIF and tap a speed. The preview changes right away, and you can type your own speed or the length you want in seconds.',
      '**Example.** A GIF of 4 seconds at 2x takes 2 seconds, and at 0.5x it takes 8 seconds.',
      '**No quality loss.** A GIF stores how long each frame stays on screen. This tool changes only those times and leaves the pictures as they are, so the file keeps its size and quality. Browsers do not play frames faster than 0.02 seconds each, so a GIF that is already very fast cannot go much faster. The page tells you when you reach that limit.',
    ],
    faq: [
      { q: 'How do I slow down a GIF?', a: 'Choose the GIF and tap 0.5x for half speed or 0.25x for a quarter. A slow GIF can look choppy, because no new frames are added.' },
      { q: 'Does changing the speed make the file bigger?', a: 'No. Only the frame times change, so the file size stays the same.' },
      { q: 'Why does my GIF not get any faster?', a: 'Its frames are already at the shortest time browsers play, 0.02 seconds.' },
    ],
  },

  'tiff-to-pdf': {
    title: 'TIFF to PDF Converter: Convert TIF and TIFF Free',
    description: 'Convert TIFF and TIF files to PDF in your browser. A TIFF with many frames becomes one page for each frame. Free, and nothing is uploaded.',
    about: [
      'Drop one or more TIFF or TIF files (the tagged image file format) and each one becomes a PDF page. A scan saved as a TIFF with several frames gives one page per frame, so a 12 frame fax becomes a 12 page PDF.',
      '**Example.** Drop scan1.tif and scan2.tif, drag the pages into the order you want, pick A4 or Letter, and press Download PDF. You can also mix TIFF files with JPG or PNG pictures in the same PDF.',
      '**Private by design.** Browsers cannot open TIFF on their own, so a small decoder runs on your device to read the file. Nothing is sent to a server.',
      'Very large TIFF scans (for example 600 dpi colour pages) need a lot of memory. If a file will not open, try a few pages at a time. Use the Picture quality setting to make the PDF smaller.',
    ],
    faq: [
      { q: 'How do I convert a TIF or TIFF file to PDF?', a: 'Drop the file onto the box, check the page order, and press Download PDF. TIF and TIFF are the same format, only the file ending differs.' },
      { q: 'Does it handle a TIFF with several pages?', a: 'Yes. Every frame in the file becomes its own page in the PDF, and you can reorder or delete pages before you download.' },
      { q: 'Can I turn a PDF into a TIFF here?', a: 'Not yet. To get pictures of each page, use PDF to PNG or PDF to JPG on Pebblebox.' },
      { q: 'Will the PDF look as sharp as the TIFF?', a: 'Pick Original in the Picture quality list to keep the full detail. The other choices make the file smaller but a little softer.' },
      { q: 'Is it free and private?', a: 'Yes. It is free, there is no limit on files, and the files stay on your device.' },
    ],
  },
  'heic-to-pdf': {
    title: 'HEIC to PDF Converter: iPhone Photos to PDF',
    description: 'Convert HEIC and HEIF photos from your iPhone to a PDF in your browser. Free, no app, and nothing is uploaded. Put many photos in one PDF.',
    about: [
      'Drop your HEIC photos, put them in order, and download one PDF with a page for each picture. It works for photos taken on an iPhone or iPad, and you can mix in JPG and PNG pictures.',
      '**Example.** Ten photos of a signed lease, dropped here and sent as one PDF, take under a minute and keep the order you chose. Pick A4 or US Letter, or choose Same as the picture to give each page the size of its photo.',
      '**No app and no upload.** The HEIC files are decoded on your device and the PDF is built there too, so your photos are never sent anywhere.',
      'If the PDF is too big to email, set Picture quality to Smaller file, or run the result through Compress PDF.',
    ],
    faq: [
      { q: 'How do I convert a HEIC photo to PDF?', a: 'Drop the photo on the box, press Download PDF. For several photos, drop them all, drag them into order first, and you get one PDF.' },
      { q: 'Can I turn many HEIC photos into one PDF?', a: 'Yes. Each photo becomes one page, and you can drag pages to reorder, turn them or delete them before you download.' },
      { q: 'Why do my iPhone photos end in HEIC?', a: 'It is the default iPhone photo format because the files are smaller. Many sites and printers do not accept it, which is why a PDF or JPG is often needed. You can change the camera format in Settings, Camera, Formats.' },
      { q: 'Does it work on a phone?', a: 'Yes. Open this page in Safari or Chrome on your phone, tap the box and choose photos from your library.' },
    ],
  },
  'delete-pdf-pages': {
    title: 'Delete PDF Pages: Remove Pages From a PDF Free',
    description: 'Delete pages from a PDF in your browser. Type the page numbers to remove, such as 2, 4 to 6, and download the new file. Free, and nothing is uploaded.',
    about: [
      'Drop a PDF, type the pages you want to remove, and press Delete and download. You get a new PDF with only the pages you kept. Your original file is not changed.',
      '**Example.** To remove page 2 and pages 4 to 6, type 2, 4-6. The tool says how many pages were removed and how many are left.',
      '**Want to see the pages first?** Use the PDF Page Organizer, which shows each page as a picture so you can pick the ones to drop. Use this page when you already know the page numbers.',
      'You cannot delete every page. At least one page must stay. If your PDF has a password, take the password off first, then delete the pages.',
    ],
    faq: [
      { q: 'How do I delete a page from a PDF?', a: 'Drop the PDF on the box, type the page number, such as 3, and press Delete and download.' },
      { q: 'How do I delete several pages or a range?', a: 'Separate pages with commas and write ranges with a dash, for example 2, 5-8, 12. You can also write 10- to remove from page 10 to the end.' },
      { q: 'Does it change the quality of the pages that stay?', a: 'No. The pages are copied as they are, so text and pictures keep their quality.' },
      { q: 'Can I keep only one page and delete the rest?', a: 'It is quicker to use Split PDF, open Pages, choose Select pages and type the one you want to save as its own file.' },
    ],
  },
  'text-to-pdf': {
    title: 'Text to PDF Converter: Make a PDF From Text',
    description: 'Turn typed or pasted text into a PDF. Pick A4 or Letter and a text size, then download. Free, in your browser, and nothing is uploaded.',
    about: [
      'Type or paste your text, choose the page size and text size, and press Make PDF. Long text flows onto as many pages as it needs, with lines wrapped to fit.',
      '**Example.** Paste the text of a letter or notes, choose Letter and 12 pt, and you get a plain PDF you can email or print.',
      '**What it does not do.** The PDF is plain text in one font. There is no bold, colour or pictures. It draws basic Latin letters, and any other character (such as Hindi, Chinese or emoji) shows as a question mark. For a styled document, write it in a word processor and save as PDF.',
      'To go the other way and copy text out of a PDF, use PDF to Text.',
    ],
    faq: [
      { q: 'How do I convert text to PDF?', a: 'Paste your text into the box, choose the page size, and press Make PDF. The file downloads at once.' },
      { q: 'Can I convert a TXT file to PDF?', a: 'Open the TXT file in any editor, copy everything, and paste it here. The pasted text becomes the PDF.' },
      { q: 'Why do some characters turn into question marks?', a: 'The PDF uses a standard font that has only Latin letters. Other scripts and emoji are not in it.' },
      { q: 'How many pages can it make?', a: 'As many as your text needs. At 12 pt about 43 lines fit on an A4 page.' },
    ],
  },
  'pdf-to-text': {
    title: 'PDF to Text: Copy Text From a PDF Free',
    description: 'Copy the text out of a PDF, or save it as a TXT file. Works in your browser, nothing is uploaded. Scanned PDFs with only pictures have no text to read.',
    about: [
      'Drop a PDF and the text from every page appears in the box. Edit it if you like, then press Copy text or Download .txt. Tick the box to add a line that marks where each page starts.',
      '**Example.** A 20 page report becomes one block of text you can paste into an email, a document or a spreadsheet note.',
      '**Scans.** If the PDF is a photo or scan, the pages are pictures of text and there is nothing to copy, so you will see a message that no text was found. This tool does not do OCR (turning a picture of text into text).',
      '**Can you copy text from a PDF without a tool?** Often yes, by selecting it in a PDF viewer. This page is faster when you want all the text at once, or when the PDF will not let you select it cleanly.',
    ],
    faq: [
      { q: 'How do I copy text from a PDF?', a: 'Drop the PDF on the box, wait while the pages are read, then press Copy text.' },
      { q: 'How do I save a PDF as a text file?', a: 'After the text appears, press Download .txt. The file is named after your PDF.' },
      { q: 'Why does it say no text was found?', a: 'The PDF is probably a scan, which holds pictures and not letters. It needs OCR, which this tool does not do.' },
      { q: 'Is the layout kept?', a: 'Lines and pages are kept in reading order, but tables and columns come out as plain lines. For simple tables, try PDF to Excel, which saves a CSV.' },
    ],
  },
  'split-pdf': {
    title: 'Split PDF: Extract Pages or Save One Page',
    description: 'Split a PDF by page range, every page, a size limit or bookmarks. Save just one page of a PDF, or pull out pages 3 to 7. Free, and nothing is uploaded.',
    about: [
      'Drop a PDF and choose how to split it. Use Range for custom ranges, fixed parts or bookmarks, Pages to extract every page or pick the pages you want, or Size to keep each file under a limit.',
      '**To save one page of a PDF,** open the Pages tab, choose Select pages, type the page number, and press Split PDF. You get a new PDF with only that page.',
      '**Example.** A 40 page contract with the signature on page 38: open Pages, choose Select pages, type 38, and download a one page PDF.',
      'The previews show the pages you will get before you download. To delete pages from the original instead, use Delete PDF Pages.',
    ],
    faq: [
      { q: 'How do I save one page of a PDF?', a: 'Open the Pages tab, choose Select pages, type the page number, and press Split PDF. The new file has only that page.' },
      { q: 'How do I extract pages 3 to 7 from a PDF?', a: 'Open Pages, choose Select pages and type 3-7. With Merge the picked pages in one PDF file ticked, you get one PDF with pages 3, 4, 5, 6 and 7.' },
      { q: 'Can I make each page its own file?', a: 'Yes. Open the Pages tab and choose Extract all pages. Every page becomes its own PDF, saved together in one ZIP.' },
      { q: 'Is the original changed?', a: 'No. Your file stays as it was and the split files are new.' },
    ],
  },

  'resize-image-512x512': {
    title: 'Resize Image to 512 x 512 Pixels (Free)',
    description: 'Resize any picture to exactly 512 by 512 pixels for app icons, Discord server icons and stickers. Crop or fit, free, and nothing is uploaded.',
    about: [
      'Drop a picture and get it back at exactly 512 by 512 pixels. Crop the edges to fill the square, or fit the whole picture and fill the rest with a colour or a blurred copy.',
      '**Where 512 x 512 is used.** The Google Play app icon is a 512 by 512 pixel PNG. Telegram stickers use 512 pixels on the long side. Discord suggests 512 by 512 for server icons. It is also the native size of many AI image models such as Stable Diffusion 1.5.',
      '**Example.** A 1200 by 800 photo is cut to an 800 by 800 square from the middle and shrunk to 512 by 512. Choose Save as PNG when the result is an icon or sticker, so the edges stay clean.',
    ],
    faq: [
      { q: 'How do I resize an image to 512x512?', a: 'Drop the picture, choose crop or fit, pick PNG or JPG, and download. The result is always 512 by 512 pixels.' },
      { q: 'What file type does the Google Play icon need?', a: 'A PNG. Choose PNG under Save as, and check the file stays within the store limits shown in its console.' },
      { q: 'Will it keep a transparent background?', a: 'With PNG or WebP and the Fit option, the empty area is filled with the fill colour you choose. Pick the colour you want behind the picture.' },
    ],
  },
  'resize-image-256x256': {
    title: 'Resize Image to 256 x 256 Pixels (Free)',
    description: 'Resize any picture to exactly 256 by 256 pixels for avatars, small icons and game sprites. Crop or fit, free, and nothing is uploaded.',
    about: [
      'Drop a picture and it comes back at exactly 256 by 256 pixels. Crop to fill the square, or fit the whole picture on a colour or a blurred copy of itself.',
      '**Where 256 x 256 is used.** Profile avatars on forums and apps, small app and desktop icons (the largest size inside a Windows icon file is 256 by 256), and game textures and sprites.',
      '**Example.** A wide 1600 by 900 photo of a face can be cropped with the Middle option to a square and then shrunk to 256 by 256, which also makes the file small enough to upload as an avatar.',
    ],
    faq: [
      { q: 'How do I resize a picture to 256x256?', a: 'Drop it on the box, choose crop or fit, and download. The size is always 256 by 256 pixels.' },
      { q: 'Does the picture get squashed?', a: 'No. It is cropped or fitted, never stretched.' },
      { q: 'Can I make a Windows icon from it?', a: 'Resize here, then use Image to ICO on Pebblebox to turn the square picture into an .ico file.' },
    ],
  },
  'resize-image-300x300': {
    title: 'Resize Image to 300 x 300 Pixels (Free)',
    description: 'Resize any picture to exactly 300 by 300 pixels for profile photos and thumbnails. Crop or fit, free, and nothing is uploaded.',
    about: [
      'Drop a picture and get it at exactly 300 by 300 pixels. Crop the edges to fill the square, or fit the whole picture and fill the rest with a colour or a blurred copy.',
      '**Where 300 x 300 is used.** Profile photos and avatars, small product thumbnails, blog author pictures and email signature photos.',
      '**Example.** A 3000 by 2000 portrait is cropped from the middle to a 2000 by 2000 square and shrunk to 300 by 300, which is a small file that loads fast. Pick WebP or JPG to keep it small.',
    ],
    faq: [
      { q: 'How do I make an image 300x300 pixels?', a: 'Drop the picture, choose crop or fit, and download. The result is always 300 by 300.' },
      { q: 'Why does a small picture look blurry at 300 x 300?', a: 'If your original is smaller than 300 pixels, it has to be enlarged and loses sharpness. Start from a larger picture when you can.' },
      { q: 'Can I resize many pictures at once?', a: 'Yes. Drop them all, and download them one by one or together as a ZIP.' },
    ],
  },
  'youtube-banner-resizer': {
    title: 'YouTube Banner Resizer (2560 x 1440)',
    description: 'Resize a picture to the YouTube channel banner size, 2560 by 1440 pixels. Crop or fit, free, and nothing is uploaded.',
    about: [
      'YouTube asks for a channel banner of 2560 by 1440 pixels. Drop your picture and it comes back at exactly that size, cropped to fill the frame or fitted on a colour or blurred copy.',
      '**Keep the important part in the middle.** YouTube shows a different amount of the banner on phones, tablets, computers and TVs. The part that is visible on every device is a strip of about 1546 by 423 pixels in the centre, so put your logo and channel name there.',
      '**Example.** A 1920 by 1080 photo is cropped to the 16 by 9 shape of the banner and enlarged to 2560 by 1440. For best quality start from a picture at least as large as the banner.',
      'YouTube accepts banner files up to 6 MB. If yours is bigger, save as JPG or run it through the Image Compressor.',
    ],
    faq: [
      { q: 'What size is a YouTube banner?', a: '2560 by 1440 pixels, with the safe area for text and logos at 1546 by 423 pixels in the centre.' },
      { q: 'Is 1024 x 576 a good YouTube banner size?', a: 'No. It has the right shape but is too small. YouTube asks for 2560 by 1440.' },
      { q: 'Which file type should I use?', a: 'JPG for photos and PNG for logos and flat colours. The file must be 6 MB or less.' },
    ],
  },

  'print-image-on-multiple-pages': {
    title: 'Print a Large Image on Multiple Pages, Free',
    description: 'Split one picture over many Letter or A4 sheets and get a PDF to print. Overlap, cut marks and page numbers included. Free, and nothing is uploaded.',
    about: [
      'Drop a picture, choose your paper and pick how many pages across the poster should be. You get a PDF with one sheet for each part of the picture. The whole picture is always kept, and the number of rows is worked out for you.',
      '**Example.** A 3 by 2 landscape photo at three Letter sheets across, with a 1/4 inch margin and overlap, prints as a poster of about 31 by 20.7 inches.',
      '**Overlap and cut marks.** Each sheet repeats a small strip of the sheet beside it, so you can trim one edge and glue it over the next with no white gap. The margin shows cut marks, the sheet number, the row and the column.',
      '**Sharpness.** The tool shows the PPI of the finished print and warns you under 100. A poster seen from across a room can go lower than a photo you hold in your hand.',
      '**Limits.** One picture at a time and up to 100 sheets. Print the PDF at 100% or Actual size. If your printer shrinks the page to fit, the sheets come out smaller than planned.',
    ],
    faq: [
      { q: 'How do I print one picture on several pages?', a: 'Drop it here, choose the paper and the pages across, download the PDF, and print it at 100%.' },
      { q: 'Which size can I make with four sheets?', a: 'Four Letter sheets in portrait, two across and two down, hold up to 15.8 x 20.8 inches with a 1/4 inch margin and overlap.' },
      { q: 'Can I set an exact poster size?', a: 'Yes. Set the size by width in inches or cm and type the number. The height follows the shape of the picture.' },
      { q: 'Why is there a white border on each sheet?', a: 'Most home printers cannot print to the edge of the paper. Trim along the cut marks to remove it.' },
      { q: 'Is my picture uploaded?', a: 'No. The PDF is made in your browser.' },
    ],
  },
  'photo-storage-calculator': {
    title: 'Photo Storage Calculator: How Many Fit?',
    description: 'Work out how many photos fit on a 32GB, 64GB, 128GB or 256GB card or phone. Pick the kind of photo or type your own size. Free, no sign up.',
    about: [
      'Choose the size of your memory card, USB stick or phone, then the kind of photo you take. The calculator shows about how many fit and how much space that leaves for each day of a month.',
      '**Example.** A 32 GB card holds about 8,680 phone photos in JPG at 3.5 MB each, or about 1,120 camera RAW files at 27 MB each.',
      '**How it counts.** One GB is 1,000 MB, the way makers label cards. Formatting takes a little, so the calculator uses 95% of the size on the label.',
      '**Limits.** Photo sizes change with the scene. Leaves, crowds and night shots make bigger files than a plain sky. For a closer answer, look at the size of a few of your own photos and choose My own size. On a phone, add the space that the system and your apps already use.',
    ],
    faq: [
      { q: 'How many photos can 64GB hold?', a: 'About 17,300 phone photos in JPG at 3.5 MB each, or about 6,750 camera JPGs at 9 MB each.' },
      { q: 'How do I find the size of one photo?', a: 'Open the photo details in your gallery, or right click the file on a computer and look at its properties or info.' },
      { q: 'Why is there less space than the label says?', a: 'The file system keeps some space for itself, and many computers count 1 GB as a slightly larger amount, so a 32 GB card can show as about 29.8 GB.' },
      { q: 'How can I fit more photos?', a: 'Use HEIC on your phone, or make copies smaller with the Image Compressor before you move them.' },
    ],
  },
  'print-multiple-photos-on-one-page': {
    title: 'Print Multiple Photos on One Page, Free',
    description: 'Put 2, 4, 6, 9 or more photos on one page, or print exact 4x6, 5x7 and wallet sizes. Get a PDF for Letter or A4. Free, and nothing is uploaded.',
    about: [
      'Drop your photos and choose how many go on each page. You get a PDF that prints the same way from Windows, a Mac or a phone. You can also pick an exact print size, and the tool fits as many as it can on your paper.',
      '**Example.** Eight wallet photos of 2.5 x 3.5 inches fit on one Letter page with a small space between them. Set Copies of each photo to 8 to fill the page with one picture.',
      '**Crop or keep.** Fill the box covers the whole space and trims the edges of the photo. Show the whole photo keeps everything and may leave white at the sides.',
      '**Limits.** Up to 100 pages at a time. Each photo is saved at 300 pixels for each inch of its box. Print at 100% or Actual size, or the exact sizes will come out smaller.',
    ],
    faq: [
      { q: 'How do I print 4 pictures on one page?', a: 'Drop four photos, choose 4 per page, download the PDF and print it.' },
      { q: 'How many 4x6 photos fit on a Letter page?', a: 'Two. A Letter page also holds two 5x7 photos, four 3.5x5 photos or eight wallet photos with a small space between them.' },
      { q: 'Can I print the same photo many times on one page?', a: 'Yes. Add the photo once and raise Copies of each photo.' },
      { q: 'Are my photos uploaded?', a: 'No. The PDF is made in your browser.' },
    ],
  },
  'inches-to-pixels-calculator': {
    title: 'Inches to Pixels Calculator, Any PPI or DPI',
    description: 'Convert inches to pixels or pixels to inches at 72, 96, 150, 300 or any PPI. See the size in cm and megapixels too. Free, no sign up.',
    about: [
      'Type a size in inches and pick how many pixels go in each inch. You get the size in pixels, in cm and in megapixels. Switch the direction to see how large a picture will print.',
      '**Example.** 8 x 10 inches at 300 PPI is 2,400 x 3,000 pixels, or 7.2 megapixels. The same size at 96 PPI is only 768 x 960 pixels.',
      '**Which number to use.** Choose 300 for photos and print, 150 for a large poster, and 96 for web pages. PPI and DPI mean the same thing here.',
      '**Limits.** Pixels are rounded to whole numbers. A browser counts 96 pixels as one inch, but a real screen can be more or less than that.',
    ],
    faq: [
      { q: 'How many pixels are in an inch?', a: 'It depends on the use. Web pages count 96, and a sharp photo print uses 300.' },
      { q: 'How do I convert pixels to inches?', a: 'Divide the pixels by the PPI. 1,200 pixels at 300 PPI is 4 inches.' },
      { q: 'What is 1920 x 1080 in inches?', a: 'It is 6.4 x 3.6 inches at 300 PPI, and 20 x 11.25 inches at 96 PPI.' },
    ],
  },
  'image-size-checker': {
    title: 'Image Size and DPI Checker, Free Online',
    description: 'Check the pixels, DPI, print size, megapixels and file size of one or many pictures. Works on phones and computers, and nothing is uploaded.',
    about: [
      'Drop one or many pictures and read the width and height in pixels, the DPI saved in the file, the largest sharp print, the shape, the file size and the type.',
      '**Example.** A 3,000 x 2,000 picture prints sharp at 10 x 6.7 inches, even if the DPI in the file says 72.',
      '**DPI in file.** This is a note for printers that some programs save. If the file has none, the checker says Not set. It does not guess a number.',
      '**Limits.** The sharp print size is based on 300 pixels for each inch. It shows the size only and does not change the picture.',
    ],
    faq: [
      { q: 'How do I check the DPI of an image?', a: 'Drop the picture here and read the DPI in file column.' },
      { q: 'Why does it say Not set?', a: 'The file has no DPI saved in it. This is common for screenshots and web pictures. Use the pixels to judge the print size.' },
      { q: 'Does a higher DPI number make a picture sharper?', a: 'No. Only the pixels matter. Changing the number alone does not add detail.' },
    ],
  },
  'csv-to-pdf': {
    title: 'CSV to PDF Converter: Turn a Table Into a PDF',
    description: 'Convert a CSV file or pasted data into a clean table PDF. Header row repeats on every page, wide tables turn sideways. Free, and nothing is uploaded.',
    about: [
      'Drop a CSV file, or paste your rows, and press Make PDF. You get a table with a shaded header, columns sized to their content, and long cells wrapped onto more lines. A long table continues on the next pages and the header row is repeated at the top of each one.',
      '**Example.** Paste Item, Quantity and Price rows from a spreadsheet and send the PDF to a customer as a price list. The separator is found for you, so semicolon and tab files from Excel work too.',
      '**Wide tables.** With Auto, a table of more than five columns turns the page sideways. You can also choose the page size, the text size and whether to shade every other row.',
      '**Limits.** The PDF uses a standard font, so only Latin letters are drawn and other characters show as a question mark. Very wide tables with many columns get small text, so lower the text size or split the columns across files. The data is read on your device and never uploaded.',
    ],
    faq: [
      { q: 'How do I convert a CSV file to PDF?', a: 'Drop the file on the box, check the page size and direction, and press Make PDF.' },
      { q: 'How do I turn an Excel sheet into a PDF table?', a: 'In Excel choose Save as and pick CSV, then drop that file here. You can also copy the cells and paste them into the box.' },
      { q: 'Does the header row repeat on every page?', a: 'Yes, when First row is a header is ticked. The header is bold and shaded.' },
      { q: 'Why does my file show the wrong columns?', a: 'The separator may have been guessed wrong. Choose comma, semicolon, tab or pipe yourself in the Separator list.' },
      { q: 'Can I convert a CSV to a different format instead?', a: 'Yes. Pebblebox also has CSV to JSON, CSV to HTML Table and CSV to XML.' },
    ],
  },
  'svg-to-pdf': {
    title: 'SVG to PDF Converter: Convert SVG Files Free',
    description: 'Convert SVG drawings and logos to PDF in your browser. One page for each file, in the order you choose. Free, and nothing is uploaded.',
    about: [
      'Drop one or more SVG files and each becomes a page in a PDF. Choose A4, US Letter, or Same as the picture to give every page the exact shape of its drawing.',
      '**Example.** Drop a logo.svg and a poster.svg, put them in order, pick Same as the picture, and download a two page PDF you can send to a printer or a client.',
      '**How it is made.** Each SVG is drawn at high resolution (about 2000 pixels on the long side) and placed on the page as a picture. It looks sharp on screen and in print, but the lines are not kept as editable vector shapes and text inside the drawing cannot be selected. If you need true vector output, print the SVG to PDF from a vector editor such as Inkscape.',
      'SVG files that load outside pictures or fonts from the web may show gaps, because the drawing is made on your device without those files.',
    ],
    faq: [
      { q: 'How do I convert an SVG to PDF?', a: 'Drop the SVG on the box, check the page size, and press Download PDF.' },
      { q: 'Does the PDF stay vector?', a: 'No. The drawing is placed as a high resolution picture. It is sharp for most uses, but the shapes cannot be edited.' },
      { q: 'Can I put several SVGs in one PDF?', a: 'Yes. Each file becomes a page, and you can drag the pages into order.' },
      { q: 'Is my file uploaded?', a: 'No. The conversion happens on your device.' },
    ],
  },
};
