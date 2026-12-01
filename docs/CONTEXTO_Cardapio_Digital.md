# CONTEXTO — Cardápio Digital com Pedidos para Restaurantes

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
