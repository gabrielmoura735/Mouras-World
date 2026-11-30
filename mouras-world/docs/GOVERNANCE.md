# Governança, Segurança e Regras de Execução

> Regras que protegem o negócio, os clientes e os dados — desde o dia zero.

---

## 1. Princípios de Segurança

- **Autenticação segura** em qualquer sistema: senhas fortes, MFA obrigatório para contas administrativas.
- **Backups regulares** de código (GitHub), dados de clientes e configurações. Mínimo: backup semanal.
- **Criptografia** em trânsito (HTTPS obrigatório) e em repouso para dados sensíveis.
- **Gestão de segredos** — chaves de API, tokens e senhas nunca ficam no código. Usar variáveis de ambiente ou cofres (Vercel env, `.env.local` no `.gitignore`).
- **Atualizações** — manter dependências atualizadas, monitorar vulnerabilidades conhecidas.

---

## 2. O que a IA NÃO Pode Fazer

A inteligência artificial (Claude Code, Moura.ai ou qualquer agente) **nunca** deve executar sem aprovação humana explícita:

| Ação proibida | Motivo |
|---------------|--------|
| Excluir dados críticos | Irreversível, risco de perda |
| Alterar preços ou valores financeiros | Impacto direto na receita |
| Fazer pagamentos ou movimentar dinheiro | Risco financeiro |
| Contratar pessoas ou assumir compromissos | Obrigação legal |
| Assinar contratos ou aceitar termos | Responsabilidade jurídica |
| Publicar mudanças críticas em produção | Pode afetar clientes ativos |
| Alterar permissões administrativas | Risco de segurança |
| Enviar mensagens em massa sem revisão | Risco de spam / LGPD |
| Apagar pastas de projeto sem confirmação | Pode destruir trabalho em andamento |

A IA pode **sugerir** qualquer uma dessas ações. A **execução** depende do Gabriel.

---

## 3. Controle de Acesso (RBAC)

Mesmo com operação solo, definir papéis desde já facilita a escala futura.

| Papel | Permissões |
|-------|------------|
| **Fundador (Gabriel)** | Acesso total. Aprova decisões críticas. |
| **Assistente / IA** | Leitura e escrita em código e docs. Sem acesso a financeiro, contratos ou dados sensíveis de clientes sem aprovação. |
| **Freelancer (futuro)** | Acesso ao projeto específico que está trabalhando. Sem acesso a outros clientes ou dados internos. |
| **Cliente (futuro)** | Visualização do próprio projeto. Sem acesso a outros clientes ou ao sistema interno. |

Implementar separação real quando houver mais de uma pessoa no sistema.

---

## 4. Dados de Clientes

- **Separação**: dados de cada cliente ficam isolados — nunca misturar projetos.
- **Proteção**: não expor dados de um cliente para outro, nem em demos ou portfólio (sem autorização).
- **Backup**: manter cópia do projeto entregue ao cliente por pelo menos 12 meses.
- **Exclusão**: se o cliente pedir para remover seus dados, cumprir em até 15 dias.
- **Mínimo necessário**: coletar apenas o que precisa para entregar o serviço (nome, contato, conteúdo do site).

---

## 5. Regras de Execução do Claude Code

Antes de qualquer ação no workspace:

1. **Analisar** o ambiente e os arquivos existentes antes de modificar.
2. **Não apagar** projetos, pastas ou arquivos sem confirmação explícita.
3. **Documentar** decisões técnicas relevantes.
4. **Separar** o que é para agora do que é futuro — não implementar tudo de uma vez.
5. **Respeitar** a estrutura de pastas definida no CLAUDE.md.
6. **Testar** antes de declarar pronto — funcionalidade = frontend + backend + dados + permissões + erros tratados.
7. **Não inventar dados** — se não tem informação, perguntar.

---

## 6. Conformidade Legal

**Agora (LGPD):**
- Informar ao cliente quais dados são coletados e por quê.
- Não compartilhar dados de clientes com terceiros sem consentimento.
- Permitir acesso, correção e exclusão de dados pessoais.
- Manter registro simples de tratamento de dados.

**Futuro (escala internacional):**
- GDPR (Europa) quando houver clientes/operação na UE.
- Regulamentações locais de cada país onde operar.
- Nomeação de DPO quando exigido por volume de dados ou legislação.

---

## 7. Decisões Pendentes do Fundador

- [ ] Criar política de privacidade para o site da Mouras-World?
- [ ] Criar termos de uso / termos de serviço?
- [ ] Definir contrato padrão com clientes (cláusulas de dados, entrega, suporte)?
- [ ] Implementar backup automatizado dos projetos de clientes?
- [ ] Definir política de retenção de dados (quanto tempo guardar após fim do contrato)?
