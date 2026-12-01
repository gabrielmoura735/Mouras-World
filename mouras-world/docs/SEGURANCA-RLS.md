# Segurança do Mouras-World — Configuração manual no Supabase

## Ações necessárias antes do lançamento

### 1. Variáveis de ambiente na Vercel
No projeto Vercel → Settings → Environment Variables, configurar:
- `NEXT_PUBLIC_APP_URL`: domínio público (ex.: `https://mouras-world.vercel.app`)
- `NEXT_PUBLIC_SUPABASE_URL`: URL do projeto Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: chave `anon`/public do Supabase
- `SUPABASE_SERVICE_ROLE_KEY`: chave `service_role`, somente no servidor. Nunca usar `NEXT_PUBLIC_` nesse segredo.

### 2. Row Level Security (RLS)
Ativar RLS em toda tabela que contenha dados de usuários. Usar políticas que restrinjam leitura, criação, edição e exclusão por `auth.uid()`.

Exemplo genérico (adaptar nomes e colunas ao schema real antes de executar):

```sql
alter table public.profiles enable row level security;

create policy "Usuário lê somente seu perfil"
on public.profiles for select to authenticated
using (id = (select auth.uid()));

create policy "Usuário cria somente seu perfil"
on public.profiles for insert to authenticated
with check (id = (select auth.uid()));

create policy "Usuário atualiza somente seu perfil"
on public.profiles for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));
```

**Não executar o SQL de exemplo sem conferir o schema e testar cada política.** Aplicar tabelas separadamente e testar com dois usuários diferentes.

### 3. Backup
Configurar backups automáticos e retenção no painel Supabase → Database → Backups. A disponibilidade e retenção variam conforme o plano Supabase.

### 4. Auth e senhas
Supabase Auth gerencia hashing de senhas e tokens de sessão. Ativar confirmação de e-mail, configurar URLs permitidas de retorno (`/auth/callback`) e revisar limites de tentativas no painel Auth.

### 5. Segredos no Git
- Manter `.env`, `.env.local`, `.env.production` e chaves privadas fora do Git.
- Se algum segredo já foi enviado ao GitHub, removê-lo do histórico não invalida a chave: rotacioná-la no provedor imediatamente.
- Nunca usar service-role key no cliente.

### Limites do rate limiting local
O middleware atual mantém contadores em memória por instância. Em funções serverless, isso não é um limite global confiável; para produção, usar rate limiter compartilhado (Redis/Upstash, plataforma Vercel ou Supabase) e controles Auth do Supabase.