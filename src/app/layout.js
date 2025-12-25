'use client';

import './globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const data = {
  title: 'Blog Next.js Saya',
  description: 'Belajar Next.js App Router',
};

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const navClass = (path) =>
    pathname === path || pathname.startsWith(path + '/')
      ? 'font-bold text-emerald-600 border-b-2 border-emerald-600'
      : 'hover:text-emerald-500';

  return (
    <html lang="id">
      <body className="bg-white-50 text-gray-900">
        <nav className="p-4 bg-white shadow-md flex gap-4">
          <Link href="/" className={navClass('/')}>
            Home
          </Link>

          <Link href="/blog" className={navClass('/blog')}>
            Blog
          </Link>

          <Link href="/about" className={navClass('/about')}>
            About
          </Link>
        </nav>

        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
