import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Sidebar } from './components/Sidebar';
import { NotificationManager } from './components/NotificationManager';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Pet Care Manager',
  description: 'Manage your pet care schedule easily with our interactive platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex h-screen font-sans">
        <NotificationManager />
        <Sidebar />
        <main className="flex-1 overflow-y-auto w-full h-full">
          {children}
        </main>
      </body>
    </html>
  );
}
