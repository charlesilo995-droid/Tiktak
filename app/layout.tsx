import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tiktak',
  description: 'A modern social media community'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
