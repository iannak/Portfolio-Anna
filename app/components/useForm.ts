import { useState } from "react";

export const FORM_ACTION = "https://formspree.io/f/mdkzwalv";

export const fieldClass =
  "mt-1.5 block w-full rounded-lg border border-transparent bg-soft px-3.5 py-2.5 text-base font-normal text-ink transition focus:border-ink/50 focus:bg-card focus:outline-none focus:ring-3 focus:ring-ink/10";

/** O Formspree usa o campo "email" como endereço de resposta. */
export async function sendToFormspree(data: FormData): Promise<boolean> {
  try {
    const response = await fetch(FORM_ACTION, { method: "POST", body: data, headers: { Accept: "application/json" } });
    return response.ok;
  } catch {
    return false;
  }
}

/** Envia o formulário sem sair da página. */
export function useForm(send: (data: FormData) => Promise<boolean>, onSent?: (data: FormData) => void) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    const ok = await send(data);
    if (ok) {
      form.reset();
      onSent?.(data);
    }
    setStatus(ok ? "success" : "error");
  }

  return { status, onSubmit };
}
