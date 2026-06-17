import type { Metadata } from 'next';
import { Fraunces, Lexend, Quicksand } from 'next/font/google';
import './globals.css';

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-quicksand',
});

const lexend = Lexend({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lexend',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
});

const themeInitScript = `
  (function () {
    try {
      var theme = localStorage.getItem('theme');
      var readingMode = localStorage.getItem('reading-mode');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (theme === 'dark' || (!theme && prefersDark)) {
        document.documentElement.classList.add('dark');
      }
      if (readingMode === 'easier') {
        document.body.classList.add('easier-reading');
      }
    } catch (error) {
      console.warn('Failed to initialize accessibility preferences.', error);
    }
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL('https://happysenses.ca'),
  title: 'Happy Senses',
  description: 'Sensory-friendly spaces for everyone.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${quicksand.variable} ${lexend.variable} ${fraunces.variable}`}>
      <body className="font-sans text-charcoal antialiased dark:bg-[#141A20] dark:text-dark-text-primary">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
