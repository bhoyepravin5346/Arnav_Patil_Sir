import { poppins } from './fonts';
import './globals.css';

const title = 'Arnav Patil | One-to-One Strategic Call for Jewellery Business Owners';
const description =
  'Book a One-to-One Strategic Call with Arnav Patil and find the right strategic direction to build a strong, structured and growth-oriented jewellery business.';

export const metadata = {
  title,
  description,
  openGraph: { title, description, locale: 'en_IN', type: 'website' },
  icons: { icon: '/logo/mr_arnav_patil.png', apple: '/logo/mr_arnav_patil.png' },
};

export const viewport = { themeColor: '#0b0907' };

export default function RootLayout({ children }) {
  return (
    <html lang="hi" className={`${poppins.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
