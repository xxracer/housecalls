import { Fraunces, Geist, Geist_Mono, Newsreader } from 'next/font/google';

export const displayFont = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const bodyFont = Geist({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const serifFont = Newsreader({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

export const monoFont = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const fontClasses = `${displayFont.variable} ${bodyFont.variable} ${serifFont.variable} ${monoFont.variable}`;
