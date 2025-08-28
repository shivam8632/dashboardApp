import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Dashboard App',
  viewport: 'width=device-width, initial-scale=1', // responsive
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
