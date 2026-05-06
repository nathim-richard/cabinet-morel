import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-forest text-cream/70">
      <div className="section-container py-12 grid md:grid-cols-3 gap-10">

        <div>
          <p className="font-serif text-cream text-lg font-medium mb-3">
            Cabinet Morel <span className="text-sand-light">Kinésithérapie</span>
          </p>
          <p className="text-sm leading-relaxed">
            Cabinet conventionné secteur 1. Prise en charge kinésithérapique à Lyon 6e depuis 2012.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-widest uppercase text-muted-light mb-4">Navigation</p>
          <ul className="space-y-2 text-sm">
            {[
              ["Accueil", "/"],
              ["Prestations", "/prestations"],
              ["Équipe", "/equipe"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-cream transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-widest uppercase text-muted-light mb-4">Coordonnées</p>
          <address className="not-italic text-sm space-y-1.5 leading-relaxed">
            <p>12 rue de la République</p>
            <p>69006 Lyon</p>
            <p className="mt-3">04 78 00 00 00</p>
            <p>contact@cabinet-morel.fr</p>
          </address>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="section-container py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} Cabinet Morel Kinésithérapie — Tous droits réservés</p>
          <p>Site réalisé par <span className="text-cream/60">Votre Nom</span> — Portfolio freelance</p>
        </div>
      </div>
    </footer>
  );
}
