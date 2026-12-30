"use client";

import { useState } from "react";
import type { Lang } from "../content";
import Icon from "./Icon";

const copy = {
  pt: {
    name: "Nome",
    email: "E-mail",
    subject: "Assunto",
    message: "Mensagem",
    send: "Enviar mensagem",
    sending: "Enviando...",
    success: "Mensagem enviada. Respondo em breve.",
    error: "Não foi possível enviar. Tente de novo ou escreva para o e-mail desta página.",
  },
  en: {
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
    send: "Send message",
    sending: "Sending...",
    success: "Message sent. I will reply soon.",
    error: "The message could not be sent. Try again or write to the email address on this page.",
  },
};

const field = "mt-1.5 block w-full rounded-lg border border-transparent bg-soft px-3.5 py-2.5 text-base font-normal text-ink transition focus:border-ink/50 focus:bg-card focus:outline-none focus:ring-3 focus:ring-ink/10";

export default function ContactForm({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const t = copy[lang];

  // O Formspree usa o campo "email" como endereço de resposta.
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (response.ok) form.reset();
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form action="https://formspree.io/f/mdkzwalv" method="POST" onSubmit={handleSubmit} className="relative space-y-4 text-sm font-medium">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="block">
          {t.name}
          <input type="text" name="name" autoComplete="name" required className={field} />
        </label>
        <label className="block">
          {t.email}
          <input type="email" name="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <label className="block">
        {t.subject}
        <input type="text" name="subject" required className={field} />
      </label>
      <label className="block">
        {t.message}
        <textarea name="message" rows={5} required className={field} />
      </label>
      <button type="submit" disabled={status === "sending"} className="button solid w-full cursor-pointer disabled:cursor-wait disabled:opacity-60">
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
