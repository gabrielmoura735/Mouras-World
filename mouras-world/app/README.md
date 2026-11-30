# Mouras-World Member App

Aplicação separada para a área de membros. O site institucional atual continua
estático e não é alterado por este app.

## Rodar localmente

1. Instale as dependências com `npm install`.
2. Copie `.env.example` para `.env.local`.
3. Configure `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SUPABASE_URL` e
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Aplique `supabase/migrations/0001_platform_core.sql` no projeto Supabase.
5. Execute `npm run dev`.

O cadastro pede nome, e-mail e senha. O Supabase pode exigir confirmação do
e-mail antes do primeiro acesso. Não coloque chaves `service_role`, tokens de
pagamento ou credenciais sociais em variáveis `NEXT_PUBLIC_*`.

## Deploy separado na Vercel

Crie um projeto Vercel apontando para este repositório e defina
`mouras-world/app` como Root Directory. Configure as mesmas variáveis de
ambiente e cadastre a URL de produção e `/auth/callback` nas URLs permitidas
do Supabase.

Pagamentos, fontes de afiliados, vídeos e redes sociais ainda não estão
conectados. O painel financeiro começa vazio e só exibe registros recebidos
de fontes autorizadas. A integração de pagamentos deve ser definida antes de
ativar cobranças reais.
