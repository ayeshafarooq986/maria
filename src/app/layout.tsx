import React, { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

type Props = { children: ReactNode };

const Layout = ({ children }: Props) => {
  return (
    <html lang="en">
      <body>
        <header className="bg-orange-600 text-white p-4">
          <nav className="flex gap-6 justify-center">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-orange-600 text-white p-4 text-center">
          © 2025 SoundCloud Clone
        </footer>
      </body>
    </html>
  );
};

export default Layout;
