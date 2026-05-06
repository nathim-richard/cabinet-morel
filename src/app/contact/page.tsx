// app/contact/page.tsx
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Rendez-vous",
  description: "Contactez le Cabinet Morel Kinésithérapie à Lyon 6e. Prise de RDV par téléphone ou via notre formulaire en ligne.",
};

export default function ContactPage() {
  return (
    <div className="section-container py-16 md:py-28">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">

        {/* Infos */}
        <div>
          <p className="section-eyebrow">Nous contacter</p>
          <div className="w-10 h-0.5 bg-sand mb-6" />
          <h1 className="font-serif text-4xl md:text-5xl font-medium text-forest mb-6 leading-tight">
            Prenez rendez-vous
          </h1>
          <p className="text-muted leading-relaxed mb-10">
            Pour un premier bilan ou une prise en charge, contactez-nous par téléphone
            ou via le formulaire. Nous vous répondons dans les 24 h ouvrées.
          </p>

          <div className="space-y-6">
            {[
              { label: "Adresse", value: "12 rue de la République, 69006 Lyon" },
              { label: "Téléphone", value: "04 78 00 00 00" },
              { label: "Email", value: "contact@cabinet-morel.fr" },
              { label: "Horaires", value: "Lun–Ven : 8 h – 19 h · Sam : 9 h – 13 h" },
            ].map(({ label, value }) => (
              <div key={label} className="border-b border-forest/10 pb-5">
                <p className="text-xs tracking-widest uppercase text-muted mb-1">{label}</p>
                <p className="text-forest font-medium">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <ContactForm />
      </div>
    </div>
  );
}
