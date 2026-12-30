"use client";

import type { Lang } from "../content";
import Icon from "./Icon";
import { FORM_ACTION, fieldClass, sendToFormspree, useForm } from "./useForm";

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

export default function ContactForm({ lang }: { lang: Lang }) {
  const { status, onSubmit } = useForm(sendToFormspree);
  const t = copy[lang];

  return (
    <form action={FORM_ACTION} method="POST" onSubmit={onSubmit} className="relative space-y-4 text-sm font-medium">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="block">
          {t.name}
          <input type="text" name="name" autoComplete="name" required className={fieldClass} />
        </label>
        <label className="block">
          {t.email}
          <input type="email" name="email" autoComplete="email" required className={fieldClass} />
        </label>
      </div>
      <label className="block">
        {t.subject}
        <input type="text" name="subject" required className={fieldClass} />
      </label>
      <label className="block">
        {t.message}
        <textarea name="message" rows={5} required className={fieldClass} />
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
