import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'FLIN RP | MJU PORTAL', description: 'Министерство юстиции — служебный портал FLIN RP' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body>{children}</body></html>; }
