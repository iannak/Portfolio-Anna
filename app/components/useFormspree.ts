import { useState } from "react";

export const FORM_ACTION = "https://formspree.io/f/mdkzwalv";

export const fieldClass =
  "mt-1.5 block w-full rounded-lg border border-transparent bg-soft px-3.5 py-2.5 text-base font-normal text-ink transition focus:border-ink/50 focus:bg-card focus:outline-none focus:ring-3 focus:ring-ink/10";

/** Envia o formulário sem sair da página. O Formspree usa o campo "email" como endereço de resposta. */
export function useFormspree() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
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

  return { status, onSubmit };
}
