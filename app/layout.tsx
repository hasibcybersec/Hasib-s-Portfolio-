import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: "Hasib Hossain | Cybersecurity & Web Security Specialist",
  description: "Official portfolio of Hasib Hossain — Cybersecurity & Web Security Specialist, Ethical Hacker at Etarnity Global Innovation (Khulna, Bangladesh). Web App Penetration Testing, OWASP Top 10, Kali Linux, and Security Automation.",
  keywords: [
    'Hasib Hossain',
    'hasibcybersec',
    'Cybersecurity Specialist',
    'Web Security',
    'Ethical Hacker',
    'Penetration Tester',
    'OWASP Top 10',
    'Kali Linux',
    'Etarnity Global Innovation',
    'Khulna Bangladesh',
  ],
  authors: [{ name: 'Hasib Hossain' }],
  icons: {
    icon: '/kali-dragon-white.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}>
      <head>
        <link rel="icon" href="/kali-dragon-white.png" />
      </head>
      <body className="bg-[#000000] text-zinc-100 antialiased font-sans selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
