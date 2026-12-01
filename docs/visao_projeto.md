# Visão Geral do Projeto — Cardápio Digital

## 1. Declaração do Problema
Em bares e restaurantes tradicionais, o fluxo de atendimento depende totalmente da comanda em papel e da presença física constante do garçom para entregar o cardápio e anotar pedidos. Esse modelo gera gargalos operacionais:
* O cliente espera sem saber quando será atendido.
* A equipe não tem visibilidade objetiva de há quanto tempo cada mesa aguarda.
* Anotações manuais causam erros de comunicação com a cozinha e perda de pedidos.

## 2. A Solução
Uma aplicação web ágil e responsiva focada no navegador mobile do cliente e no painel operacional da equipe do restaurante:
1. **Cliente:** Lê um QR Code ou acessa a URL da sua mesa (`/mesa/:numero`), visualiza pratos e bebidas com preços reais, monta a sua comanda, envia para a cozinha e pode chamar o garçom com um clique. Tudo sem necessidade de criar conta ou instalar aplicativo.
2. **Equipe (Garçom e Cozinha):** Acompanha um painel Kanban/Lista em tempo real ordenado por ordem cronológica e tempo de espera (ex: "esperando há 15 min"). Pode ajustar quantidades e marcar como atendido.
3. **Administrador:** Gerencia o catálogo de produtos e preços através de um painel de controle protegido.

---

## 3. Matriz de Perfis e Personas

| Perfil | Identificação no Sistema | Autenticação | Papel e Responsabilidades |
| :--- | :--- | :--- | :--- |
| **Cliente** | Anônimo (associado à `mesa`) | Nenhuma (Acesso Público) | Consulta cardápio, adiciona itens ao carrinho, envia pedidos da sua mesa e chama garçom. |
| **Equipe** | `usuario` | Supabase Auth (E-mail + Senha) | Visualiza fila de pedidos, monitora tempo de espera, ajusta quantidades e marca pedidos atendidos. |
| **Administrador**| `admin` | Supabase Auth (E-mail + Senha) | Tem todos os poderes da equipe + CRUD completo de itens do cardápio e alteração de preços. |

---

## 4. Escopo do MVP vs Evoluções Futuras

### O que está no MVP:
- [x] Cardápio público acessível por mesa (`/mesa/:numero`).
- [x] Filtro de itens por categoria e visualização de detalhes (nome, descrição, preço).
- [x] Carrinho de compras local e envio de pedido vinculado à mesa.
- [x] Botão "Chamar Garçom" com sinalização em tempo real na fila.
- [x] Fila operacional de pedidos para a equipe com contador de tempo decorrido.
- [x] Ajuste de quantidade de itens no pedido e conclusão de atendimento.
- [x] Autenticação de equipe com perfil (`admin` vs `usuario`) derivado da tabela `profiles`.
- [x] CRUD completo de itens do cardápio exclusivo para administradores.
- [x] Políticas de segurança Row Level Security (RLS) protegendo o PostgreSQL.

### O que fica para versões futuras (Fora do MVP):
- ❌ **Pagamento online (PIX / Cartão na mesa):** Complexidade alta de integração com adquirentes e estornos.
- ❌ **Módulo de delivery:** Exigiria controle de rotas, endereços, taxas de entrega e cálculo de frete.
- ❌ **PWA instalável e Push Notifications nativas:** A web responsiva atual supre a necessidade com menor atrito.
- ❌ **Relatórios de fechamento de caixa e curva ABC:** Pertencem a um ERP ou módulo analítico avançado.

---

## 5. Cronograma Didático (2 Aulas de Desenvolvimento)

* **Aula 1 [Segunda-feira] — Fundação e Cardápio:**
  * Modelagem no Supabase, schema SQL, triggers de perfil e RLS.
  * Setup do Vite + Tailwind v4 + React Router.
  * Autenticação (`AuthContext`, login e rotas protegidas).
  * CRUD do Cardápio pelo Admin via `useQuery` e `useMutation`.
  * Visualização pública do cardápio pelo cliente.

* **Aula 2 [Quarta-feira] — Transações e Operação em Tempo Real:**
  * Carrinho de compras e envio de pedidos pelo cliente (`orders` + `order_items`).
  * Botão de chamado do garçom.
  * Tela da Fila de Pedidos para equipe com cálculo de tempo decorrido.
  * Ações da equipe (ajustar quantidade, marcar atendido).
  * Polimento visual acessível e responsivo, deploy no GitHub e Vercel.
