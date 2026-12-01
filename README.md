# 🍽️ Cardápio Digital com Pedidos para Restaurantes

Aplicação web completa desenvolvida com a metodologia **Spec-Driven Development (SDD)** para a disciplina de **Desenvolvimento Front-end** (Curso de Sistemas de Informação).

---

## 🚀 Sobre o Projeto

O sistema resolve um dos maiores gargalos operacionais em bares e restaurantes: a espera desnecessária pelo garçom e a falta de visibilidade sobre o tempo de espera das mesas.

* **Cliente:** Acessa pelo navegador do celular (`/mesa/:numero`), visualiza pratos com preços reais, monta a comanda, envia o pedido para a cozinha e pode chamar o garçom com um clique — sem precisar instalar aplicativo nem criar conta.
* **Equipe (Garçom / Cozinha):** Acompanha uma fila cronometrada de pedidos em tempo real, monitorando há quantos minutos cada mesa aguarda, ajustando itens e concluindo atendimentos.
* **Administrador:** Gerencia todo o catálogo de pratos, bebidas, categorias e preços através de um painel de controle protegido.

---

## 🛠️ Stack Tecnológica

* **Frontend:** [React](https://react.dev/) + [Vite](https://vitejs.dev/) em JavaScript puro.
* **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`.
* **Roteamento:** [React Router v6](https://reactrouter.com/).
* **Data Fetching & Cache:** [TanStack Query v5](https://tanstack.com/query).
* **Backend & Banco de Dados:** [Supabase](https://supabase.com/) (Auth, PostgreSQL e Row Level Security).
* **Hospedagem & CI/CD:** [GitHub](https://github.com/) e [Vercel](https://vercel.com/).

---

## 📁 Estrutura do Repositório

```
cardapiodigital/
├── .agent/
│   └── skills/
│       └── sdd-spec-writer/       # SKILL oficial de Spec-Driven Development
├── docs/                          # Documentação de visão, contexto e design
│   ├── CONTEXTO_Cardapio_Digital.md
│   ├── PROMPT_1_Concepcao_do_Projeto.md
│   ├── PROMPT_2_Especificacao_Tecnica_React_Supabase.md
│   ├── visao_projeto.md           # Resumo executivo, escopo do MVP e regras
│   ├── arquitetura.md             # Diagramas e fluxo de dados
│   └── design.md                  # Tokens de cores, acessibilidade e UI
├── specs/                         # Especificações formais (SDD)
│   ├── README.md                  # Índice e fluxo de implementação
│   ├── 01-auth-perfis.spec.md     # Autenticação, perfis e RLS
│   ├── 02-cardapio-crud.spec.md   # Catálogo e CRUD do administrador
│   ├── 03-pedidos-fluxo.spec.md   # Pedidos, chamados e fila com timer
│   ├── 04-frontend-rotas-componentes.spec.md # Rotas, estados e layouts
│   └── 05-banco-rls-schema.spec.md# Schema DDL, triggers e segurança RLS
├── database/
│   └── schema.sql                 # Script SQL oficial pronto para o Supabase
├── frontend/                      # Código fonte da aplicação React (próxima etapa)
│   ├── src/
│   └── vercel.json
├── CLAUDE.md                      # Instruções e diretrizes de desenvolvimento
└── README.md
```

---

## 📑 Metodologia SDD (Spec-Driven Development)

Neste projeto, **nenhuma linha de código é produzida antes de sua especificação técnica validada**. Consulte o diretório [`specs/`](file:///c:/tmp/cardapiodigital/specs/README.md) para verificar contratos de dados, regras de negócio e critérios de aceitação de cada funcionalidade.

---

## ⚙️ Como Executar o Banco no Supabase

1. Crie um projeto gratuito no [Supabase](https://supabase.com).
2. Em **Authentication > Providers > Email**, desmarque a opção *"Confirm email"*.
3. No **SQL Editor**, cole e execute o script [`database/schema.sql`](file:///c:/tmp/cardapiodigital/database/schema.sql).
4. Crie uma conta de usuário e promova para `admin` executando:
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE id = (SELECT id FROM auth.users WHERE email = 'seu_email@admin.com');
   ```
