This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Recomendações (Supabase)

O formulário de recomendações salva no Supabase como pendente. A aprovação é feita em `/admin`.

1. Crie um projeto no Supabase e execute `supabase/recommendations.sql` no SQL Editor.
2. Em Authentication, crie o seu usuário com e-mail e senha.
3. Autorize esse usuário no SQL Editor, trocando o e-mail:

```sql
insert into public.admins (user_id) select id from auth.users where email = 'voce@exemplo.com';
```

4. Defina as variáveis em `.env.local` e na Vercel, e publique de novo:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Use a chave publicável. A chave secreta (`service_role` ou `sb_secret_...`) ignora as regras de acesso e nunca deve entrar no site.

Sem essas variáveis, o formulário envia tudo por e-mail pelo Formspree.
