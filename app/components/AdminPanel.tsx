"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { useCallback, useEffect, useState } from "react";
import { SUPABASE_KEY, SUPABASE_URL, type Recommendation } from "../supabase";
import { fieldClass } from "./useForm";

type Status = "pending" | "approved" | "rejected";
type Row = Recommendation & { email: string; status: Status };

const groups: { status: Status; title: string }[] = [
  { status: "pending", title: "Aguardando aprovação" },
  { status: "approved", title: "Publicadas" },
  { status: "rejected", title: "Recusadas" },
];

let client: SupabaseClient | undefined;
const supabase = () => (client ??= createClient(SUPABASE_URL, SUPABASE_KEY));

export default function AdminPanel() {
  const [view, setView] = useState<"loading" | "login" | "denied" | "list">("loading");
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data: auth } = await supabase().auth.getSession();
    if (!auth.session) return setView("login");

    const admin = await supabase().from("admins").select("user_id");
    if (admin.error) {
      setError("Não foi possível carregar. Atualize a página para tentar de novo.");
      return setView("list");
    }
    if (admin.data.length === 0) return setView("denied");

    const list = await supabase().from("recommendations").select("*").order("created_at", { ascending: false });
    if (list.error) setError("Não foi possível carregar. Atualize a página para tentar de novo.");
    else setRows(list.data);
    setView("list");
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o estado só muda depois da resposta do servidor
    void load();
  }, [load]);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const result = await supabase().auth.signInWithPassword({
      email: String(data.get("email")),
      password: String(data.get("password")),
    });
    if (result.error) setError("Não foi possível entrar. Confira o e-mail e a senha.");
    else await load();
    setBusy(false);
  }

  async function signOut() {
    await supabase().auth.signOut();
    setRows([]);
    setError("");
    setView("login");
  }

  async function changeStatus(id: string, status: Status) {
    setBusy(true);
    setError("");
    const result = await supabase().from("recommendations").update({ status }).eq("id", id).select("id");
    if (result.error || result.data.length === 0) setError("A mudança não foi salva. Tente de novo.");
    else setRows((current) => current.map((row) => (row.id === id ? { ...row, status } : row)));
    setBusy(false);
  }

  if (view === "loading") return <p className="text-muted">Carregando...</p>;

  if (view === "login") {
    return (
      <form onSubmit={signIn} className="max-w-sm space-y-4 text-sm font-medium">
        <label className="block">
          E-mail
          <input type="email" name="email" autoComplete="username" required className={fieldClass} />
        </label>
        <label className="block">
          Senha
          <input type="password" name="password" autoComplete="current-password" required className={fieldClass} />
        </label>
        <button type="submit" disabled={busy} className="button solid cursor-pointer disabled:opacity-60">{busy ? "Entrando..." : "Entrar"}</button>
        <p role="alert">{error}</p>
      </form>
    );
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-muted">
          {view === "denied" ? "Esta conta não tem permissão para aprovar recomendações." : "O que você aprovar aparece no site em cerca de um minuto."}
        </p>
        <button type="button" onClick={signOut} className="button outlined cursor-pointer">Sair</button>
      </div>
      <p role="alert" className="mb-4 font-medium">{error}</p>
      {view === "list" && groups.map(({ status, title }) => {
        const items = rows.filter((row) => row.status === status);
        return (
          <section key={status} className="mb-10">
            <h2 className="mb-4 text-xl font-medium">{title} ({items.length})</h2>
            <ul className="space-y-4">
              {items.map((row) => (
                <li key={row.id} className="rounded-2xl border border-line bg-card p-6">
                  <p className="whitespace-pre-line break-words leading-relaxed">{row.message}</p>
                  <p className="mt-4 font-medium">{row.name}</p>
                  <p className="break-words text-sm text-muted">{row.relation}</p>
                  <p className="break-words text-sm text-muted">
                    {row.email}, {new Date(row.created_at).toLocaleDateString("pt-BR")}
                  </p>
                  {row.linkedin && <a href={row.linkedin} target="_blank" rel="noopener noreferrer" className="break-all text-sm underline">{row.linkedin}</a>}
                  <div className="mt-5 flex flex-wrap gap-3">
                    {status !== "approved" && <button type="button" disabled={busy} onClick={() => changeStatus(row.id, "approved")} className="button solid cursor-pointer disabled:opacity-60">Aprovar</button>}
                    {status !== "rejected" && <button type="button" disabled={busy} onClick={() => changeStatus(row.id, "rejected")} className="button outlined cursor-pointer disabled:opacity-60">{status === "approved" ? "Tirar do site" : "Recusar"}</button>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
