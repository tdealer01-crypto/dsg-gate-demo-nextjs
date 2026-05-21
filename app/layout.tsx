import type { ReactNode } from 'react';

export const metadata = {
  title: 'DSG Gate Demo Next.js',
  description: 'Demo app for DSG Secure Deploy Gate'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 40 }}>
        {children}
      </body>
    </html>
  );
}
