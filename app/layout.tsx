// Layout racine requis par Next.js App Router
// Ce layout minimal enveloppe toute l'application
// Le vrai layout avec i18n se trouve dans app/[locale]/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SunuLink Global - Connecter les marchés, bâtir l\'avenir',
  description: 'Votre partenaire de confiance dans le commerce international et l\'immobilier au Sénégal',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Layout racine avec <html> et <body> requis par Next.js
  // Le layout [locale] gère le contenu i18n avec la locale
  // On utilise 'fr' par défaut pour l'attribut lang
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

