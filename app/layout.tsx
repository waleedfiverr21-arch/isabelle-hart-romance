import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-500.css';
import '@fontsource/dm-sans/latin-600.css';
import '@fontsource/caveat/latin-400.css';
import './globals.css';
import { ReaderProvider } from '@/components/reader-context';
import { Header, Footer, RevealObserver } from '@/components/shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://isabelle-hart-romance.flashyrhea8.chatgpt.site'),
  title: { default: 'Isabelle Hart — Stories to fall in love with', template: '%s | Isabelle Hart' },
  description: 'Six contemporary love stories, two lovely little worlds. Explore the books of fictional romance author Isabelle Hart, a Chapterform portfolio concept.',
  openGraph: { type: 'website', title: 'Isabelle Hart — Stories to fall in love with', description: 'Little escapes. Big feelings. Happy endings.', images: [{ url: '/images/where-we-begin.webp', width: 1024, height: 1536 }] },
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><ReaderProvider><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><RevealObserver/></ReaderProvider></body></html>; }
