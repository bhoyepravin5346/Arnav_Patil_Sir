import { Poppins } from 'next/font/google';

// Poppins covers both Latin and Devanagari (Hindi) text.
export const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin', 'devanagari'],
  display: 'swap',
  variable: '--font-poppins',
  fallback: ['system-ui', 'Arial', 'sans-serif'],
});
