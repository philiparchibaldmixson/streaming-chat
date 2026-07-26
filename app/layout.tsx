import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Streaming Chat',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 min-h-screen flex flex-col justify-center">
        {children}
      </body>
    </html>
  );
}
