import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Prestations" };

const prestations = [
  {
    category: "Rééducation",
    items: [
      { title: "Post-chirurgicale", desc: "Genou, épaule, hanche, rachis. Reprise fonctionnelle progressive après opération." },
      { title: "Neurologique", desc: "AVC, SEP, traumatismes crâniens. Accompagnement pluri-disciplinaire." },
      { title: "Respiratoire", desc: "BPCO, asthme, mucoviscidose. Drainage bronchique et réhabilitation." },
    ],
  },
  {
    category: "Sport & performance",
    items: [
      { title: "Traumatologie sportive", desc: "Entorses, claquages, tendinopathies. Retour au sport sécurisé." },
      { title: "Préparation physique", desc: "Renforcement musculaire, proprioception, prévention des blessures." },
      { title: "Récupération", desc: "Massage sportif, cryothérapie, étirements actifs." },
    ],
  },
  {
    category: "Bien-être & douleur",
    items: [
      { title: "Lombalgies & cervicalgies", desc: "Approche manuelle et éducation thérapeutique du patient." },
      { title: "Drainage lymphatique", desc: "Technique Vodder. Indiqué après chirurgie ou en cas d'œdème chronique." },
      { title: "Thérapie manuelle", desc: "Mobilisations articulaires, techniques myofasciales, trigger points." },
    ],
  },
];

export default function PrestationsPage() {
  return (
    <div className="section-container py-16 md:py-28">
      <div className="mb-16">
        <p className="section-eyebrow">Ce que nous faisons</p>
        <div className="w-10 h-0.5 bg-sand mb-6" />
        <h1 className="section-title mb-4">Nos prestations</h1>
        <p className="text-muted max-w-xl leading-relaxed">
          Chaque prise en charge est établie sur la base d&apos;un bilan initial complet.
          Nos kinésithérapeutes adaptent le protocole à votre situation, vos objectifs et votre rythme.
        </p>
      </div>

      <div className="space-y-16">
        {prestations.map(({ category, items }) => (
          <div key={category}>
            <h2 className="font-serif text-2xl font-medium text-forest mb-6 pb-4 border-b border-forest/10">
              {category}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {items.map(({ title, desc }) => (
                <div key={title} className="bg-cream-dark rounded-lg p-6 border border-forest/8 hover:border-forest/20 transition-colors">
                  <h3 className="font-medium text-forest mb-2">{title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center bg-forest-light rounded-lg py-12 px-8">
        <h2 className="font-serif text-2xl font-medium text-forest mb-3">
          Vous avez une question sur une prestation ?
        </h2>
        <p className="text-muted text-sm mb-6 max-w-md mx-auto">
          N&apos;hésitez pas à nous contacter avant votre premier rendez-vous pour en savoir plus sur notre approche.
        </p>
        <Link href="/contact" className="btn-primary">
          Prendre contact
        </Link>
      </div>
    </div>
  );
}
