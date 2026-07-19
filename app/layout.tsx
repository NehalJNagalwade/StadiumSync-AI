import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'StadiumSync AI - World Cup 2026',
  description: 'GenAI Assistant for Stadium Operations and Fan Experience',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
