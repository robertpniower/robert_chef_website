// app/layout.tsx
import './globals.css';
import { fontVariables } from './fonts';

export const metadata = {
  title: 'Mar i Muntanya | Private chef in Barcelona',
  description:
    'Bespoke culinary experiences in private residences and villas across Barcelona, the Costa Brava and Sitges.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-screen bg-stone-50 font-body antialiased text-stone-900">
        {children}
      </body>
    </html>
  );
}
