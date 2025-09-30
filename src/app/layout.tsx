import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mi Aplicación Next.js",
  description: "Aplicación de ejemplo con App Router de Next.js 13+",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav style={{ 
          padding: '1rem', 
          borderBottom: '1px solid #ccc',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/" style={{ textDecoration: 'none', color: '#0070f3' }}>
              Inicio
            </Link>
            <Link href="/productos" style={{ textDecoration: 'none', color: '#0070f3' }}>
              Productos
            </Link>
            <Link href="/blog" style={{ textDecoration: 'none', color: '#0070f3' }}>
              Blog
            </Link>
            <Link href="/contacto" style={{ textDecoration: 'none', color: '#0070f3' }}>
              Contacto
            </Link>
            <Link href="/docs" style={{ textDecoration: 'none', color: '#0070f3' }}>
              Docs
            </Link>
          </div>
        </nav>
        <main style={{ padding: '0 1rem' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
