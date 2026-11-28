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
  title: "Md. Hasib | Senior Cybersecurity Specialist & Ethical Hacker",
  description: "Official portfolio of Md. Hasib — Cybersecurity Specialist, Penetration Tester, and Red Team Operator. Features Kali Linux boot loader, security toolkits, and vulnerability research.",
  keywords: [
    'Cybersecurity',
    'Hasib',
    'Penetration Tester',
    'Ethical Hacker',
    'Kali Linux',
    'Offensive Security',
    'OSCP',
    'CEH',
    'Red Team',
    'VAPT',
    'Bug Bounty',
  ],
  authors: [{ name: 'Md. Hasib' }],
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
      <body className="bg-[#030712] text-slate-100 antialiased font-sans selection:bg-cyan-500 selection:text-black">
        {children}
      </body>
    </html>
  );
}
