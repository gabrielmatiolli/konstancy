import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Envio de e-mail por SMTP. Sem custo: Gmail com "senha de app"
 * (smtp.gmail.com, porta 465). Com domínio próprio, qualquer SMTP serve. Sem
 * SMTP configurado, em desenvolvimento o e-mail é impresso no terminal do
 * `next dev`; em produção, falha alto.
 */

let transporte: Transporter | null | undefined;

function obterTransporte() {
  if (transporte !== undefined) return transporte;
  const host = process.env.SMTP_HOST;
  if (!host) {
    transporte = null;
    return null;
  }
  const porta = Number(process.env.SMTP_PORTA || 465);
  transporte = nodemailer.createTransport({
    host,
    port: porta,
    secure: porta === 465,
    auth: { user: process.env.SMTP_USUARIO, pass: process.env.SMTP_SENHA },
  });
  return transporte;
}

export interface Email {
  para: string;
  assunto: string;
  texto: string;
  html: string;
}

export async function enviarEmail(email: Email) {
  const smtp = obterTransporte();
  if (!smtp) {
    if (process.env.NODE_ENV === "production") throw new Error("SMTP não configurado. Veja o .env.example.");
    console.info(`\n[email:dev] para ${email.para} — ${email.assunto}\n${email.texto}\n`);
    return;
  }
  await smtp.sendMail({
    from: process.env.EMAIL_REMETENTE || process.env.SMTP_USUARIO,
    to: email.para,
    subject: email.assunto,
    text: email.texto,
    html: email.html,
  });
}

const escapar = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** E-mail do código: o número grande no topo, legível na prévia da notificação. */
export function emailDeCodigo({ nome, codigo, motivo }: { nome: string; codigo: string; motivo: string }) {
  const primeiroNome = nome.split(" ")[0];
  const texto = `Oi, ${primeiroNome}!\n\nSeu código do Konstancy é: ${codigo}\n\n${motivo} Ele vale por 15 minutos.\n\nSe não foi você, é só ignorar este e-mail.`;
  const html = `<!doctype html>
<html lang="pt-BR"><body style="margin:0;background:#ffffff;font-family:Figtree,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1b201d">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:440px">
        <tr><td style="font-size:24px;font-weight:bold;letter-spacing:-0.8px;color:#08874b;padding-bottom:32px">konstancy</td></tr>
        <tr><td style="font-size:26px;line-height:1.2;font-weight:bold;letter-spacing:-0.6px">Oi, ${escapar(primeiroNome)}! Seu código é:</td></tr>
        <tr><td style="padding:24px 0">
          <div style="font-size:38px;font-weight:bold;letter-spacing:10px;text-indent:10px;text-align:center;background:#f4f6f5;border-radius:20px;padding:24px 0">${codigo}</div>
        </td></tr>
        <tr><td style="font-size:16px;line-height:1.5;color:#626966">${escapar(motivo)} Ele vale por 15 minutos.<br><br>Se não foi você, é só ignorar este e-mail.</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
  return { texto, html };
}
