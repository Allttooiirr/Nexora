import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'NEXORA — Business Intelligence', description: 'An intelligent workspace for understanding and improving business operations.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
