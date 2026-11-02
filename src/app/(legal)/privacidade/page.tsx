export const metadata = { title: "Privacidade" };

export default function PaginaPrivacidade() {
  const contato = process.env.NEXT_PUBLIC_EMAIL_CONTATO;
  return (
    <>
      <h1>Política de privacidade</h1>
      <p className="text-suave">Última atualização: outubro de 2026.</p>

      <h2>O que guardamos</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Conta: nome, e-mail, celular (opcional), foto de perfil e senha, guardada só como hash.</li>
        <li>Uso: check-ins, fotos, descrições, curtidas, comentários e desafios.</li>
        <li>Aparelho: dados da inscrição de notificações, se você ativar.</li>
        <li>Pagamento: status da assinatura. Os dados do cartão ficam com a Stripe, não com o Konstancy.</li>
      </ul>

      <h2>Para que usamos</h2>
      <p>
        Para fazer o app funcionar: mostrar seus check-ins à sua família, enviar notificações, confirmar seu e-mail, recuperar
        sua senha e cobrar a assinatura. Não vendemos seus dados.
      </p>

      <h2>Quem vê suas fotos</h2>
      <p>Só as pessoas da sua família no Konstancy. As fotos ficam em armazenamento privado e o app confere quem pede cada uma.</p>

      <h2>Com quem compartilhamos</h2>
      <p>
        Com os fornecedores que mantêm o serviço no ar: Vercel (hospedagem), Neon (banco de dados), Cloudflare (armazenamento
        das fotos), Stripe (pagamentos) e Google (envio de e-mails). Alguns deles podem processar dados fora do Brasil.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção ou exclusão dos seus dados. Dados de
        cobrança podem ser mantidos pelo prazo exigido em lei.
      </p>

      <h2>Contato</h2>
      <p>{contato ? `Pedidos sobre seus dados: ${contato}.` : "Pedidos sobre seus dados: use os canais informados no site."}</p>
    </>
  );
}
