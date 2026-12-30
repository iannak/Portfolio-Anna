"use client";

import type { Lang } from "../content";
import Icon from "./Icon";
import { FORM_ACTION, fieldClass, useFormspree } from "./useFormspree";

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
    error: "The recommendation could not be sent. Try again or write to the email address on this page.",
  },
};

export default function RecommendationForm({ lang }: { lang: Lang }) {
  const { status, onSubmit } = useFormspree();
  const t = copy[lang];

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
    </form>
  );
}
