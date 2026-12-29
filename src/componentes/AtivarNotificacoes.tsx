"use client";

import { useEffect, useState } from "react";
import { Bell, BellOff, Loader2 } from "lucide-react";
import { enviarPushDeTeste, removerInscricao, salvarInscricao } from "@/acoes/push";

type Estado = "carregando" | "sem-https" | "sem-suporte" | "instalar-ios" | "bloqueado" | "desligado" | "ligado";

function chaveVapid(base64: string) {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const bruto = atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bruto, (c) => c.charCodeAt(0));
}

function ehIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function instalado() {
  return window.matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && navigator.standalone === true);
}

/**
 * Liga/desliga o push neste aparelho. No iPhone o Web Push só existe com o
 * app instalado na tela de início (iOS 16.4+) — antes disso, ensina a instalar.
 */
export function AtivarNotificacoes() {
  const [estado, setEstado] = useState<Estado>("carregando");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    (async () => {
      // Service worker e push só existem em HTTPS (ou localhost). Aberto pelo
      // IP da rede em http://, o navegador simplesmente não oferece as APIs.
      if (!window.isSecureContext) return setEstado("sem-https");
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        return setEstado(ehIOS() && !instalado() ? "instalar-ios" : "sem-suporte");
      }
      if (Notification.permission === "denied") return setEstado("bloqueado");
      const registro = await navigator.serviceWorker.ready;
      const inscricao = await registro.pushManager.getSubscription();
      if (inscricao) {
        // Reenvia sempre: garante que o servidor tem a inscrição deste aparelho na conta atual.
        await salvarInscricao(inscricao.toJSON(), navigator.userAgent);
        setEstado("ligado");
      } else {
        setEstado("desligado");
      }
    })();
  }, []);

  async function ligar() {
    setOcupado(true);
    try {
      const permissao = await Notification.requestPermission();
      if (permissao !== "granted") return setEstado(permissao === "denied" ? "bloqueado" : "desligado");
      const registro = await navigator.serviceWorker.ready;
      const inscricao = await registro.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: chaveVapid(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!),
      });
      await salvarInscricao(inscricao.toJSON(), navigator.userAgent);
      setEstado("ligado");
      await enviarPushDeTeste();
    } finally {
      setOcupado(false);
    }
  }

  async function desligar() {
    setOcupado(true);
    try {
      const registro = await navigator.serviceWorker.ready;
      const inscricao = await registro.pushManager.getSubscription();
      if (inscricao) {
        await removerInscricao(inscricao.endpoint);
        await inscricao.unsubscribe();
      }
      setEstado("desligado");
    } finally {
      setOcupado(false);
    }
  }

  const textos: Partial<Record<Estado, string>> = {
    carregando: "Verificando…",
    "sem-https":
      "As notificações precisam de conexão segura (https://). Abra o app pelo endereço com https para ativar.",
    "sem-suporte": "Este navegador não suporta notificações.",
    "instalar-ios":
      "No iPhone, as notificações só funcionam com o app instalado: toque em Compartilhar → “Adicionar à Tela de Início” e abra o Konstancy por lá.",
    bloqueado:
      "Os avisos estão bloqueados para este app. No Android: toque no cadeado ao lado do endereço (ou segure o ícone do app → Informações) → Notificações → Permitir.",
    desligado: "Saiba na hora quando alguém da família treinar, curtir ou comentar.",
    ligado: "Ligados. Você recebe check-ins, curtidas, comentários e desafios.",
  };

  const ligado = estado === "ligado";

  return (
    <section className="cartao p-5">
      <div className="flex items-start gap-4">
        {ligado ? <Bell className="mt-0.5 size-6 shrink-0" aria-hidden /> : <BellOff className="mt-0.5 size-6 shrink-0" aria-hidden />}
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold">Avisos neste aparelho</h2>
          <p className="mt-0.5 min-h-[2lh] text-[15px] text-suave md:min-h-0" aria-live="polite">
            {textos[estado]}
          </p>
        </div>
      </div>
      {/* Guarda o lugar do botão, para o que vem embaixo não descer enquanto a pessoa mira. */}
      {estado === "carregando" && <div className="esqueleto mt-5 h-12 rounded-full" aria-hidden />}
      {estado === "desligado" && (
        <button type="button" className="btn-primario mt-5 w-full" onClick={ligar} disabled={ocupado}>
          {ocupado ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Bell className="size-5" aria-hidden />} Ativar avisos
        </button>
      )}
      {ligado && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button type="button" className="btn-suave px-3" onClick={() => enviarPushDeTeste()} disabled={ocupado}>
            Enviar teste
          </button>
          <button type="button" className="btn-suave px-3" onClick={desligar} disabled={ocupado}>
            Desligar
          </button>
        </div>
      )}
    </section>
  );
}
