import { Josefin_Sans, Libre_Caslon_Text, Qwitcher_Grypen } from 'next/font/google';

// Brand fonts (Mar i Muntanya style guide)
// Josefin Sans: headings, wordmark, buttons and labels
const josefin = Josefin_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  variable: '--font-josefin',
  display: 'swap',
});

// Libre Caslon Text: body text and tagline
const caslon = Libre_Caslon_Text({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-caslon',
  display: 'swap',
});

// Qwitcher Grypen: script, only for the word "Menu" and a few large titles (48px or larger)
const qwitcher = Qwitcher_Grypen({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '700'],
  variable: '--font-qwitcher',
  display: 'swap',
});

export const fontVariables = `${josefin.variable} ${caslon.variable} ${qwitcher.variable}`;
