import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "Notre Équipe" };

const team = [
  {
    name: "Dr. Julien Morel",
    role: "Kinésithérapeute fondateur",
    specialties: ["Rééducation neurologique", "Thérapie manuelle", "Kinésithérapie du sport"],
    bio: "Diplômé de l'IFMK Lyon en 2012, Julien a fondé le cabinet avec l'ambition d'offrir une prise en charge complète et humaine. Il se forme régulièrement aux nouvelles approches thérapeutiques.",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&h=480&q=80",
  },
  {
    name: "Sophie Laurent",
    role: "Kinésithérapeute",
    specialties: ["Pédiatrie", "Drainage lymphatique", "Rhumatologie"],
    bio: "Spécialisée en pédiatrie et en pathologies rhumatologiques, Sophie accueille les patients de tous âges avec une approche douce et à l'écoute.",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&h=480&q=80",
  },
  {
    name: "Théo Blanchard",
    role: "Kinésithérapeute",
    specialties: ["Sport & performance", "Traumatologie", "Récupération"],
    bio: "Ancien préparateur physique reconverti en kinésithérapie, Théo allie connaissances sportives et expertise clinique pour accompagner athlètes et actifs.",
    photo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&h=480&q=80",
  },
];

export default function EquipePage() {
  return (
    <div className="section-container py-16 md:py-28">
      <div className="mb-12 md:mb-16">
        <p className="section-eyebrow">Qui sommes-nous</p>
        <div className="w-10 h-0.5 bg-sand mb-6" />
        <h1 className="section-title mb-4">Notre équipe</h1>
        <p className="text-muted max-w-xl leading-relaxed">
          Trois kinésithérapeutes aux compétences complémentaires, unis par une même conviction :
          chaque patient mérite une attention personnalisée et un suivi rigoureux.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {team.map(({ name, role, specialties, bio, photo }) => (
          <article key={name} className="border border-forest/10 rounded-lg overflow-hidden hover:border-forest/25 transition-colors">
            {/* Photo */}
            <div className="relative h-48 overflow-hidden">
              <Image
                src={photo}
                alt={`Portrait de ${name}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            <div className="p-6 md:p-7">
              <h2 className="font-serif text-xl font-medium text-forest">{name}</h2>
              <p className="text-xs text-sand tracking-wide uppercase mt-1 mb-4">{role}</p>
              <p className="text-sm text-muted leading-relaxed mb-5">{bio}</p>

              <div>
                <p className="text-xs text-muted/70 uppercase tracking-widest mb-2">Spécialités</p>
                <div className="flex flex-wrap gap-2">
                  {specialties.map((s) => (
                    <span key={s} className="text-xs bg-forest-light text-forest-mid px-3 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Valeurs */}
      <div className="mt-16 md:mt-20 grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-forest/10 rounded-lg border border-forest/10 overflow-hidden">
        {[
          { label: "Écoute", desc: "Chaque séance commence par un échange pour comprendre votre ressenti et adapter notre approche." },
          { label: "Rigueur", desc: "Des protocoles fondés sur les données probantes, mis à jour au fil de nos formations continues." },
          { label: "Bienveillance", desc: "Un cadre de soin respectueux, où chacun peut progresser à son propre rythme, sans jugement." },
        ].map(({ label, desc }) => (
          <div key={label} className="bg-cream p-7 md:p-8">
            <h3 className="font-serif text-2xl font-medium text-forest mb-3">{label}</h3>
            <p className="text-sm text-muted leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
