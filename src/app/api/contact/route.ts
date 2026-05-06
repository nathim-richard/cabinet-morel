import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY ?? "");
  try {
    const { name, email, phone, motif, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Champs obligatoires manquants." }, { status: 400 });
    }

    const { error: err1 } = await resend.emails.send({
      from: "Cabinet Morel <onboarding@resend.dev>",
      to: ["nathimrichard@gmail.com"],
      replyTo: email,
      subject: `Nouveau message de ${name} — ${motif || "Contact site"}`,
      html: `
        <h2>Nouveau message via le site</h2>
        <table>
          <tr><td><strong>Nom</strong></td><td>${name}</td></tr>
          <tr><td><strong>Email</strong></td><td>${email}</td></tr>
          <tr><td><strong>Téléphone</strong></td><td>${phone || "—"}</td></tr>
          <tr><td><strong>Motif</strong></td><td>${motif || "—"}</td></tr>
        </table>
        <p><strong>Message&nbsp;:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });
    if (err1) throw err1;

    // Email de confirmation désactivé jusqu'à la vérification du domaine cabinet-morel.fr sur Resend
    // (plan gratuit : envoi possible uniquement vers l'email du compte Resend)

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
