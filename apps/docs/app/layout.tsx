import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Microservices API Gateway Docs',
  description: 'Run guide, health monitor, and interactive API explorer',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-950 text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
