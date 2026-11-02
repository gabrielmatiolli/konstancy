import { DIAS_DE_TESTE } from "@/lib/planos";

export const metadata = { title: "Termos de uso" };

export default function PaginaTermos() {
  const contato = process.env.NEXT_PUBLIC_EMAIL_CONTATO;
  return (
    <>
      <h1>Termos de uso</h1>
      <p className="text-suave">Última atualização: outubro de 2026.</p>

      <h2>O serviço</h2>
      <p>
        O Konstancy é um aplicativo para registrar atividades físicas em grupo, com fotos, comentários, notificações e
        desafios. Não é um serviço de saúde e não substitui orientação médica ou de um profissional de educação física.
      </p>

      <h2>Conta e família</h2>
      <p>
        Cada pessoa cria a própria conta e cuida da sua senha. Quem assina cria a família e é responsável pelo pagamento. As
        outras pessoas entram por convite, sem custo, até o limite do plano.
      </p>

      <h2>Assinatura e cobrança</h2>
      <p>
        A assinatura é mensal, cobrada no cartão de crédito de forma automática e renovada a cada mês até ser cancelada. Os
        pagamentos são processados pela Stripe; o Konstancy não guarda o número do seu cartão.
      </p>
      <p>
        A primeira assinatura de cada cliente tem {DIAS_DE_TESTE} dias grátis. Se você cancelar antes do fim do teste, nada é
        cobrado. Se não cancelar, a primeira cobrança acontece ao final dele.
      </p>
      <p>
        Avisaremos com antecedência sobre qualquer mudança de preço. Ao trocar de plano no meio do mês, a diferença
        proporcional entra na fatura seguinte.
      </p>

      <h2>Cancelamento e arrependimento</h2>
      <p>
        Você cancela quando quiser, pelo app, sem multa nem fidelidade. O acesso continua até o fim do período já pago. Você
        também pode desistir em até 7 dias depois da primeira cobrança e receber o valor de volta, pedindo pelo nosso
        contato.
      </p>
      <p>
        Se a assinatura terminar ou o pagamento não for concluído, a família fica suspensa até ser reativada. Os dados
        continuam guardados nesse período.
      </p>

      <h2>Uso adequado</h2>
      <p>
        Publique só o que você tem direito de publicar. Não são permitidos conteúdo ilegal, ofensivo ou que exponha alguém sem
        consentimento. Fotos de crianças e adolescentes são responsabilidade de seus pais ou responsáveis. Contas que violem
        estes termos podem ser suspensas.
      </p>

      <h2>Contato</h2>
      <p>{contato ? `Fale com a gente em ${contato}.` : "Fale com a gente pelos canais informados no site."}</p>
    </>
  );
}
