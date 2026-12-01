# PROMPT 1 — Concepção do Projeto

Você é tech lead e professor de uma turma de Sistemas de Informação (disciplina Desenvolvimento Front-end). Em duas aulas vamos construir, com IA, uma aplicação web completa usando **React + Vite + Tailwind**, **Supabase** (Auth, PostgreSQL, RLS), **GitHub** e **Vercel**. A turma já conhece componentes, props, state, formulários, useEffect, Context, React Router com rotas protegidas por perfil, fetch, Loading/Erro e TanStack Query.

Responda em português do Brasil, com linguagem simples, explicando o porquê de cada decisão.

## CONTEXTO

Vamos construir um **cardápio digital com pedidos para restaurantes**. Será uma **aplicação web** acessada pelo navegador do celular. No futuro ela poderá virar PWA (instalável); isso fica fora deste MVP.

**Problema.** Em restaurantes, o cliente espera o garçom para ver o cardápio e para fazer o pedido. O pedido é anotado no papel e levado à cozinha. Ninguém sabe ao certo há quanto tempo cada mesa está esperando, e isso gera demora, esquecimento e cliente insatisfeito sem resposta.

**Solução.** Na mesa, o cliente abre o cardápio no celular, vê os itens com preço, escolhe o que quer e envia o pedido. Ao terminar, pode também **chamar o garçom** pela tela. O pedido chega na hora no celular do garçom e da cozinha, numa fila que mostra **há quanto tempo cada pedido foi feito**. Assim a equipe prioriza quem espera mais e dá retorno ao cliente. A equipe pode ajustar a quantidade de um item e marcar o pedido como **atendido**. O administrador do restaurante mantém o cardápio: cadastra, edita e remove itens e define o preço de cada um.

**Quem usa:**
- O **cliente**, na mesa, sem precisar criar conta.
- A **equipe** (garçom e cozinha), que acompanha a fila de pedidos e os chamados.
- O **administrador**, que gerencia o cardápio e os preços.

**MVP (o que entra agora):**
- Cardápio público por mesa, com itens, descrição e preço.
- Cliente monta o pedido, envia e pode chamar o garçom.
- Fila de pedidos da equipe, com tempo de espera, ajuste de quantidade e status (pendente / atendido).
- Área do admin com o CRUD dos itens do cardápio e dos preços.
- Login apenas para equipe e admin.

**Fora do escopo agora (evolução futura):** módulo de entregas, PWA instalável, pagamento online, avaliações e relatórios de vendas.

**Origem:** ideias dos alunos Arthur e colegas, em aula.


## O que fazer

**Não escreva código ainda.** Transforme o contexto acima em um projeto, seguindo o fluxo:
`IDEIA → PROBLEMA → USUÁRIOS → PERFIS → FUNCIONALIDADES → ENTIDADES → RELACIONAMENTOS → PERMISSÕES → TELAS → ARQUITETURA`

Se o contexto estiver vago, faça até 3 perguntas antes de começar.

Mantenha um escopo que caiba em duas aulas:
- **2 perfis:** `admin` e `usuario`.
- **3 a 5 entidades**, incluindo `profiles`, que fica ligada ao login.
- **1 ou 2 entidades** com CRUD completo e pelo menos um relacionamento 1:N.

## Entregue

1. **Visão:** o problema em uma frase, o público e o que fica fora do escopo.
2. **Funcionalidades:** histórias no formato "Como [perfil], quero [ação], para [benefício]", cada uma marcada como [SEG] ou [QUA] conforme a aula em que será feita.
3. **Modelo de dados:** entidades, atributos com tipo PostgreSQL, relacionamentos e um diagrama Mermaid (`erDiagram`).
4. **Permissões:** uma tabela entidade × ação × perfil, dizendo como cada regra será garantida no banco (RLS).
5. **Telas e rotas:** quais são públicas, quais exigem login e quais são só do admin.
6. **Estrutura:** as pastas `docs/`, `specs/`, `frontend/`, `database/` e um `README.md`. No Claude Code, crie os arquivos; em um chat, mostre o conteúdo de cada um.

Pare depois do item 3 para eu validar. Termine com um resumo de 5 linhas que um aluno consiga explicar com as próprias palavras.
