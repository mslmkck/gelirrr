import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { ToastProvider } from '@/contexts/ToastContext';
import { ThemeProvider } from '@/contexts/ThemeContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Gelir-Gider Takip Uygulaması',
  description: 'Kişisel finans yönetimi uygulaması',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="h-full bg-gray-50 dark:bg-gray-900">
      <body className={`${inter.className} h-full`}>
        <ThemeProvider>
          <ToastProvider>
            <div className="flex flex-col h-full">
              <Navbar />
              <main className="flex-grow">
                {children}
              </main>
            </div>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}