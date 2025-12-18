'use client';

import { inter } from '@/styles/fonts';
import '@/styles/global.css';
import { SessionProvider } from 'next-auth/react';
import Header from '@/components/layout/Header';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <SessionProvider>
          <Header />      {/* HEADER EXECUTES HERE */}
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}


