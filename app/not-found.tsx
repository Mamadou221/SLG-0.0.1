// Page Not Found globale (sans i18n pour éviter les problèmes de pré-rendu)
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold text-primary-800 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-primary-700 mb-4">
          Page non trouvée
        </h2>
        <p className="text-lg text-primary-600 mb-8 max-w-md mx-auto">
          Désolé, la page que vous recherchez n'existe pas.
        </p>
        <Link
          href="/fr"
          className="inline-block bg-accent-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-colors"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

