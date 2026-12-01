# 📌 HANDOFF — Cardápio Digital (React + Supabase)

> **Documento de Continuidade de Sessão**  
> Use este documento para retomar o projeto em uma nova janela de chat ou em outra sessão de IA mantendo 100% do alinhamento técnico e metodológico.

---

## 1. Resumo Executivo do Projeto
* **Tema:** Cardápio digital com pedidos para restaurantes (foco mobile no navegador do cliente por mesa `/mesa/:numero` + fila de pedidos cronometrada para garçom/cozinha + área administrativa para gestão do cardápio).
* **Disciplina:** Desenvolvimento Front-end (Sistemas de Informação).
* **Metodologia:** **Spec-Driven Development (SDD)** — nenhuma linha de código sem especificação prévia.

---

## 2. Stack Tecnológica Inegociável
* **Frontend:** React + Vite (em JavaScript puro, **sem TypeScript**).
* **Estilização:** Tailwind CSS v4 via plugin oficial `@tailwindcss/vite`.
* **Rotas:** `react-router-dom` (Rotas públicas, `RotaPrivada`, `RotaAdmin`, Layout com `<Outlet />` e 404).
* **Estado e Cache de Dados:** `@tanstack/react-query` (`useQuery` para leituras, `useMutation` para gravações, `retry: 1`, `invalidateQueries`).
* **Backend & Banco:** Supabase (`@supabase/supabase-js`, PostgreSQL, Auth com e-mail/senha, RLS ativo em todas as tabelas).
* **Qualidade de UI:** Skill `/impeccable` antes de cada entrega de tela.
* **Hospedagem & Deploy:** GitHub + Vercel (com `frontend/vercel.json` para rewrites SPA).
* **Restrições:** Não usar Redux, Axios, bibliotecas prontas de UI (Shadcn, MUI) ou backend próprio em Node/Express.

---

## 3. Estado Atual da Execução (Onde Paramos)

### ✅ O que já foi concluído:
1. **Concepção do Projeto (Prompt 1):** Visão, personas, escopo do MVP vs evolução futura, modelo de dados relacional e histórias de usuário divididas entre Segunda [SEG] e Quarta [QUA].
2. **SKILL de SDD Criada:** Localizada em [`.agent/skills/sdd-spec-writer/SKILL.md`](file:///c:/tmp/cardapiodigital/.agent/skills/sdd-spec-writer/SKILL.md).
3. **Documentação de Contexto e Arquitetura Completa (`docs/`):**
   * [`docs/CONTEXTO_Cardapio_Digital.md`](file:///c:/tmp/cardapiodigital/docs/CONTEXTO_Cardapio_Digital.md)
   * [`docs/PROMPT_1_Concepcao_do_Projeto.md`](file:///c:/tmp/cardapiodigital/docs/PROMPT_1_Concepcao_do_Projeto.md)
   * [`docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md`](file:///c:/tmp/cardapiodigital/docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md)
   * [`docs/visao_projeto.md`](file:///c:/tmp/cardapiodigital/docs/visao_projeto.md)
   * [`docs/arquitetura.md`](file:///c:/tmp/cardapiodigital/docs/arquitetura.md)
   * [`docs/design.md`](file:///c:/tmp/cardapiodigital/docs/design.md)
4. **Especificações Técnicas Formais SDD (`specs/`):**
   * [`specs/README.md`](file:///c:/tmp/cardapiodigital/specs/README.md)
   * [`specs/01-auth-perfis.spec.md`](file:///c:/tmp/cardapiodigital/specs/01-auth-perfis.spec.md) (Auth, perfis, RLS)
   * [`specs/02-cardapio-crud.spec.md`](file:///c:/tmp/cardapiodigital/specs/02-cardapio-crud.spec.md) (Cardápio e CRUD do Admin)
   * [`specs/03-pedidos-fluxo.spec.md`](file:///c:/tmp/cardapiodigital/specs/03-pedidos-fluxo.spec.md) (Pedidos, tempo de espera e fila)
   * [`specs/04-frontend-rotas-componentes.spec.md`](file:///c:/tmp/cardapiodigital/specs/04-frontend-rotas-componentes.spec.md) (Rotas, layouts e estados de UI)
   * [`specs/05-banco-rls-schema.spec.md`](file:///c:/tmp/cardapiodigital/specs/05-banco-rls-schema.spec.md) (Schema SQL detalhado)
5. **Banco de Dados (Etapa 1 Concluída):**
   * Script [`database/schema.sql`](file:///c:/tmp/cardapiodigital/database/schema.sql) gerado e explicado para execução no Supabase SQL Editor.
   * Contém as tabelas: `profiles`, `menu_items`, `orders`, `order_items`, trigger `on_auth_user_created`, função `is_admin()` e políticas RLS para todas as tabelas.
6. **Diretrizes e Regras Gerais:**
   * [`CLAUDE.md`](file:///c:/tmp/cardapiodigital/CLAUDE.md) na raiz do projeto.
   * [`README.md`](file:///c:/tmp/cardapiodigital/README.md) na raiz do projeto.

---

## 4. Próxima Etapa Imediata (Etapa 2 — Segunda-feira)

> **Foco:** Inicialização do Frontend React com Vite, configuração de dependências, integração do Supabase e fluxo de autenticação com rotas protegidas.

### Checklist a executar na próxima sessão:
1. **Inicializar a aplicação Vite no diretório `frontend/`:**
   ```bash
   npm create vite@latest frontend -- --template react
   cd frontend
   npm install
   ```
2. **Instalar dependências obrigatórias:**
   ```bash
   npm install @tailwindcss/vite tailwindcss react-router-dom @tanstack/react-query @supabase/supabase-js
   ```
3. **Configuração de Ambiente:**
   * Criar `frontend/.env` e `frontend/.env.example` com `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`.
   * Criar `frontend/.gitignore` garantindo exclusão de `node_modules/`, `dist/` e `.env`.
   * Criar `frontend/vercel.json` com regra de reescrita para `/index.html`.
4. **Camada de Serviços e Autenticação:**
   * `frontend/src/services/supabaseClient.js`
   * `frontend/src/services/authService.js`
   * `frontend/src/contexts/AuthContext.jsx`
5. **Estrutura de Rotas e Layout Base:**
   * `frontend/src/routes/RotaPrivada.jsx`
   * `frontend/src/routes/RotaAdmin.jsx`
   * `frontend/src/components/layout/AppLayout.jsx`
   * `frontend/src/pages/LoginPage.jsx`
   * `frontend/src/pages/NotFoundPage.jsx`

---

## 5. Prompt de Retomada (Copie e Cole na Nova Sessão)

Quando abrir um novo chat ou reiniciar o agente, envie exatamente este comando:

```markdown
Olá! Estou retomando o projeto Cardápio Digital (Sistemas de Informação - Desenvolvimento Front-end).
Já concluímos toda a concepção SDD, as specs em specs/, a documentação em docs/ e o database/schema.sql.
Por favor, leia o HANDOFF.md, CLAUDE.md e execute a Etapa 2 (Segunda-feira):
- Inicializar o projeto frontend em React + Vite + Tailwind v4 no diretório frontend/
- Instalar e configurar @tanstack/react-query, react-router-dom e @supabase/supabase-js
- Configurar .env, vercel.json e .gitignore
- Criar a camada de serviços Supabase, o AuthContext e o esqueleto de rotas protegidas (RotaPrivada e RotaAdmin)
Lembre-se da regra: código simples e didático em JS puro, sem bibliotecas de componentes prontos, e pare para validação ao fim da etapa com resumo, conceito aplicado e commit sugerido.
```
