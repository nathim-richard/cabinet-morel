"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", motif: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "", motif: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputCls =
    "w-full border border-forest/20 bg-cream-dark rounded px-4 py-3 text-sm text-forest placeholder:text-muted/60 focus:outline-none focus:border-forest-mid transition-colors";

  if (status === "success") {
    return (
      <div className="bg-forest-light rounded-lg p-10 text-center">
        <p className="font-serif text-2xl font-medium text-forest mb-3">Message envoyé ✓</p>
        <p className="text-muted text-sm">Nous vous répondrons dans les 24 h ouvrées.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-cream-dark rounded-lg p-8 border border-forest/10">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted mb-2">Nom *</label>
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputCls}
            placeholder="Dupont Marie"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted mb-2">Téléphone</label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            className={inputCls}
            placeholder="06 xx xx xx xx"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Email *</label>
        <input
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className={inputCls}
          placeholder="votre@email.fr"
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Motif de consultation</label>
        <select name="motif" value={form.motif} onChange={handleChange} className={inputCls}>
          <option value="">Sélectionner un motif</option>
          <option>Rééducation post-opératoire</option>
          <option>Kinésithérapie du sport</option>
          <option>Douleurs chroniques</option>
          <option>Drainage lymphatique</option>
          <option>Pédiatrie</option>
          <option>Autre</option>
        </select>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">Message *</label>
        <textarea
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          className={inputCls}
          placeholder="Décrivez votre situation en quelques lignes…"
        />
      </div>

      {status === "error" && (
        <p className="text-red-600 text-sm">Une erreur est survenue. Veuillez réessayer ou appeler directement.</p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full text-center">
        {status === "loading" ? "Envoi en cours…" : "Envoyer le message"}
      </button>

      <p className="text-xs text-muted text-center">
        Vos données sont traitées conformément au RGPD. Elles ne sont jamais partagées.
      </p>
    </form>
  );
}
