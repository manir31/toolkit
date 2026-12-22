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
};
