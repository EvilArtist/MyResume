import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import { ExposeRegistries } from '@/components/ExposeRegistries';
import { ToastProvider } from '@/components/toast/ToastProvider';
import './globals.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: 'CV Builder',
  description: 'Create and share professional CVs',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <ExposeRegistries />
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
