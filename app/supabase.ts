// Valores públicos por natureza: quem protege os dados são as regras em supabase/recommendations.sql.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY);

export type Recommendation = {
  id: string;
  created_at: string;
  name: string;
  relation: string;
  linkedin: string | null;
  message: string;
};

const endpoint = `${SUPABASE_URL}/rest/v1/recommendations`;

/** Recomendações aprovadas. Se o banco falhar, a página continua no ar sem elas. */
export async function getApproved(): Promise<Recommendation[]> {
  if (!hasSupabase) return [];
  try {
    const query = "select=id,created_at,name,relation,linkedin,message&status=eq.approved&order=created_at.desc";
    const response = await fetch(`${endpoint}?${query}`, {
      headers: { apikey: SUPABASE_KEY },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) {
      console.warn("Recomendações: a tabela não existe no Supabase. Execute supabase/recommendations.sql no SQL Editor.");
      return [];
    }
    if (!response.ok) throw new Error(`Supabase respondeu ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Falha ao carregar recomendações:", error);
    return [];
  }
}

/** Salva como pendente. Devolve false se o banco recusar ou estiver fora do ar. */
export async function saveRecommendation(data: FormData): Promise<boolean> {
  if (!hasSupabase) return false;
  const text = (key: string) => String(data.get(key) ?? "").trim();
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({
        name: text("name"),
        email: text("email"),
        relation: text("relation"),
        linkedin: text("linkedin") || null,
        message: text("message"),
        consent: data.get("consent") === "sim",
      }),
      signal: AbortSignal.timeout(10000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
