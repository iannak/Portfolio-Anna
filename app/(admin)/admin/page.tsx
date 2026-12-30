import AdminPanel from "../../components/AdminPanel";
import { hasSupabase } from "../../supabase";

export default function Page() {
  return (
    <main className="wrap max-w-[920px] py-12">
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Recomendações</h1>
      {hasSupabase ? <AdminPanel /> : <p>O Supabase ainda não foi configurado neste ambiente.</p>}
    </main>
  );
}
