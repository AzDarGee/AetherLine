import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles
import { DashboardShell } from '@/components/Layout/DashboardShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'AetherLine - Family Tree',
  description: 'A stylish, real-time collaborative family tree builder.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="font-sans antialiased text-[#1D2125]">
        <DashboardShell>
          {children}
        </DashboardShell>
      </body>
    </html>
  );
}
