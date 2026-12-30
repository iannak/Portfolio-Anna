"use client";

import { useState } from "react";
import { contact, type Lang } from "../content";
import Icon from "./Icon";
import { saveRecommendation } from "../supabase";
import { FORM_ACTION, fieldClass, sendToFormspree, useForm } from "./useForm";

const copy = {
  pt: {
    name: "Nome",
    email: "E-mail (não será publicado)",
    relation: "Cargo e como trabalhamos juntos",
    linkedin: "Link do seu LinkedIn (opcional)",
    message: "Sua recomendação",
    consent: "Autorizo a publicação do meu nome, cargo, LinkedIn e deste texto no site.",
    send: "Enviar recomendação",
    sending: "Enviando...",
    success: "Recomendação enviada, obrigada! Ela aparece aqui depois que eu ler.",
    shareTitle: "Quer publicar também no LinkedIn?",
    shareSteps: "Copie seu texto, abra meu perfil, clique em Mais e depois em Recomendar, e cole. É preciso que sejamos conexões de 1º grau.",
    sentText: "Texto enviado",
    copy: "Copiar meu texto",
    copied: "Texto copiado",
    copyFailed: "Não foi possível copiar. Selecione o texto acima e copie.",
    open: "Abrir meu perfil no LinkedIn",
    error: "Não foi possível enviar. Tente de novo ou escreva para o e-mail desta página.",
  },
  en: {
    name: "Name",
    email: "Email (will not be published)",
    relation: "Your role and how we worked together",
    linkedin: "Link to your LinkedIn (optional)",
    message: "Your recommendation",
    consent: "I agree to have my name, role, LinkedIn and this text published on the site.",
    send: "Send recommendation",
    sending: "Sending...",
    success: "Recommendation sent, thank you! It will appear here after I read it.",
    shareTitle: "Would you like to post it on LinkedIn too?",
    shareSteps: "Copy your text, open my profile, click More and then Recommend, and paste it. We need to be 1st-degree connections.",
    sentText: "Text you sent",
    copy: "Copy my text",
    copied: "Text copied",
    copyFailed: "Could not copy. Select the text above and copy it.",
    open: "Open my LinkedIn profile",
    error: "The recommendation could not be sent. Try again or write to the email address on this page.",
  },
};

/** Salva no banco e avisa por e-mail. Se o banco falhar, o texto completo vai por e-mail para não se perder. */
async function send(data: FormData) {
  if (!(await saveRecommendation(data))) return sendToFormspree(data);
  const notice = new FormData();
  notice.set("_subject", "Nova recomendação para o portfólio");
  notice.set("message", `${data.get("name")} enviou uma recomendação. Para aprovar: ${window.location.origin}/admin`);
  void sendToFormspree(notice);
  return true;
}

export default function RecommendationForm({ lang }: { lang: Lang }) {
  const [sentText, setSentText] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const { status, onSubmit } = useForm(send, (data) => {
    setSentText(String(data.get("message")));
    setCopyState("idle");
  });
  const t = copy[lang];

  async function copyText() {
    try {
      await navigator.clipboard.writeText(sentText);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <form action={FORM_ACTION} method="POST" onSubmit={onSubmit} className="space-y-4 text-sm font-medium">
      <input type="hidden" name="_subject" value="Nova recomendação para o portfólio" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          {t.name}
          <input type="text" name="name" autoComplete="name" required maxLength={100} className={fieldClass} />
        </label>
        <label className="block">
          {t.email}
          <input type="email" name="email" autoComplete="email" required className={fieldClass} />
        </label>
        <label className="block">
          {t.relation}
          <input type="text" name="relation" required maxLength={160} className={fieldClass} />
        </label>
        <label className="block">
          {t.linkedin}
          <input type="url" name="linkedin" placeholder="https://www.linkedin.com/in/" pattern="https://([a-z]+\.)?linkedin\.com/.+" title="https://www.linkedin.com/in/..." className={`${fieldClass} placeholder:text-muted`} />
        </label>
      </div>
      <label className="block">
        {t.message}
        <textarea name="message" rows={5} required minLength={20} maxLength={1500} className={fieldClass} />
      </label>
      <label className="flex cursor-pointer items-start gap-3 py-1 font-normal text-muted">
        <input type="checkbox" name="consent" value="sim" required className="mt-0.5 size-5 shrink-0 accent-ink" />
        {t.consent}
      </label>
      <button type="submit" disabled={status === "sending"} className="button solid w-full cursor-pointer disabled:cursor-wait disabled:opacity-60 sm:w-auto">
        <Icon name="send" className="size-4" />
        {status === "sending" ? t.sending : t.send}
      </button>
      <p role="status" className="min-h-5">
        {status === "success" && t.success}
        {status === "error" && t.error}
      </p>
      {status === "success" && (
        <div className="rounded-xl border border-line bg-band p-5">
          <h4 className="text-base">{t.shareTitle}</h4>
          <p className="mt-1 text-[15px] font-normal leading-relaxed text-muted">{t.shareSteps}</p>
          <textarea readOnly aria-label={t.sentText} value={sentText} rows={4} className={fieldClass} />
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={copyText} className="button solid cursor-pointer">
              <Icon name={copyState === "copied" ? "check" : "copy"} className="size-4" />
              {copyState === "copied" ? t.copied : t.copy}
            </button>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="button outlined">
              <Icon name="linkedin" className="size-4" />
              {t.open}
            </a>
          </div>
          <p role="status" className="mt-2 font-normal text-muted">{copyState === "failed" && t.copyFailed}</p>
        </div>
      )}
    </form>
  );
}
