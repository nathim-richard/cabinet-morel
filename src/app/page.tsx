import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Cabinet Morel Kinésithérapie — Lyon 6e",
};

const services = [
  {
    label: "Rééducation",
    description:
      "Post-chirurgie, traumatologie, neurologie. Protocoles personnalisés et suivi rigoureux du patient.",
    icon: "🫀",
  },
  {
    label: "Kinésithérapie du sport",
    description:
      "Prévention des blessures, récupération et optimisation des performances pour tous les niveaux.",
    icon: "🏃",
  },
  {
    label: "Rhumatologie & douleur",
    description:
      "Lombalgies, cervicalgies, arthrose. Approche globale combinant mobilisation et thérapie manuelle.",
    icon: "💆",
  },
  {
    label: "Drainage lymphatique",
    description:
      "Technique douce favorisant la circulation, utilisée en post-opératoire ou pour les insuffisances veineuses.",
    icon: "🌊",
  },
  {
    label: "Pédiatrie",
    description:
      "Accompagnement des enfants dès le plus jeune âge : torticolis, scoliose, troubles de la posture.",
    icon: "🌱",
  },
  {
    label: "Téléconsultation",
    description:
      "Consultations à distance pour le bilan, le suivi ou les conseils d'exercices à domicile.",
    icon: "📱",
  },
];

const trustItems = [
  "Conventionné Secteur 1",
  "Accès PMR",
  "Parking disponible",
  "Lyon 6e — Métro Foch",
];

export default function Home() {
  return (
    <>
      {/* Trust bar */}
      <div className="bg-cream-dark border-b border-forest/8">
        <div className="section-container py-3 flex flex-wrap gap-x-8 gap-y-1">
          {trustItems.map((item) => (
            <span key={item} className="flex items-center gap-2 text-xs text-muted tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-mid shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="section-container pt-16 pb-20 md:pt-28 md:pb-32">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          <div>
            <p className="section-eyebrow">Cabinet de kinésithérapie — Lyon</p>
            <div className="w-10 h-0.5 bg-sand mb-6" />
            <h1 className="font-serif text-display font-medium text-forest mb-6">
              Retrouver le{" "}
              <em className="text-forest-mid not-italic italic">mouvement</em>,<br />
              à votre rythme.
            </h1>
            <p className="text-muted leading-relaxed mb-8 max-w-md">
              Prise en charge personnalisée en rééducation, sport et rhumatologie.
              Un accompagnement humain, dans un cabinet pensé pour votre confort.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <Link href="/contact" className="btn-primary">
                Prendre rendez-vous
              </Link>
              <Link href="/prestations" className="btn-ghost">
                Découvrir nos soins →
              </Link>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
              alt="Kinésithérapeute accompagnant un patient lors d'une séance de rééducation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-forest/10" />
            {/* Badge stats */}
            <div className="absolute bottom-5 left-5 bg-cream/95 backdrop-blur-sm px-5 py-4 rounded-lg shadow-sm">
              <p className="font-serif text-3xl font-medium text-forest leading-none">+1 200</p>
              <p className="text-xs text-muted mt-1 tracking-wide">patients accompagnés</p>
            </div>
            <div className="absolute top-5 right-5 bg-cream/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-sm">
              <p className="font-serif text-2xl font-medium text-forest leading-none">12 ans</p>
              <p className="text-xs text-muted mt-1 tracking-wide">d&apos;expérience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialty tags */}
      <div className="bg-cream-dark border-y border-forest/8 py-4">
        <div className="section-container flex flex-wrap gap-2">
          {["Rééducation post-op", "Kinésithérapie du sport", "Rhumatologie", "Pédiatrie", "Drainage lymphatique", "Téléconsultation"].map(
            (tag) => (
              <span
                key={tag}
                className="border border-forest/20 rounded-full px-4 py-1.5 text-xs text-forest-mid tracking-wide"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </div>

      {/* Services grid */}
      <section className="py-20 md:py-24 bg-cream">
        <div className="section-container">
          <div className="mb-14">
            <p className="section-eyebrow">Nos spécialités</p>
            <h2 className="section-title max-w-lg">
              Des soins adaptés à chaque situation
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-forest/10 border border-forest/10 rounded-lg overflow-hidden">
            {services.map(({ label, description, icon }) => (
              <div key={label} className="bg-cream p-6 md:p-8 hover:bg-cream-dark transition-colors duration-200">
                <div className="w-10 h-10 bg-forest-light rounded-full flex items-center justify-center text-base mb-5">
                  {icon}
                </div>
                <h3 className="font-serif text-xl font-medium text-forest mb-3">{label}</h3>
                <p className="text-sm text-muted leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/prestations" className="btn-primary">
              Toutes nos prestations
            </Link>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-forest py-12 md:py-16">
        <div className="section-container text-center">
          <h2 className="font-serif text-2xl md:text-4xl font-medium text-cream mb-4">
            Prêt à reprendre soin de vous ?
          </h2>
          <p className="text-muted-light text-sm mb-8 max-w-md mx-auto leading-relaxed">
            Contactez-nous pour un premier bilan ou pour toute question. Réponse sous 24 h.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-cream text-forest text-xs tracking-widest uppercase px-6 py-3 rounded hover:bg-sand-light transition-colors duration-200"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </>
  );
}
