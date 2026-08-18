import type {Metadata} from 'next';
import { Syne, Manrope } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-syne',
});

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'PreVU | Immersive 3D & Design',
  description: 'High-impact design firm specializing in interactive digital experiences.',
  openGraph: {
    title: 'PreVU | Immersive 3D & Design',
    description: 'High-impact design firm specializing in interactive digital experiences.',
    images: [
      {
        url: 'https://i.postimg.cc/XYKy9sjc/Screenshot-2026-08-18-223511.png',
        width: 1200,
        height: 630,
        alt: 'PreVU - Immersive 3D & Design',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PreVU | Immersive 3D & Design',
    description: 'High-impact design firm specializing in interactive digital experiences.',
    images: ['https://i.postimg.cc/XYKy9sjc/Screenshot-2026-08-18-223511.png'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
              }
              window.scrollTo(0, 0);
            `,
          }}
        />
      </head>
      <body className={`${syne.variable} ${manrope.variable} font-body bg-neutral-950 text-neutral-50 antialiased selection:bg-indigo-500/30 selection:text-indigo-200`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
