---
name: sdd-spec-writer
description: >-
  Guia e metodologia padrão para Spec-Driven Development (SDD). Use esta skill sempre que
  for conceber, planejar, arquitetar e documentar novos módulos, sistemas ou funcionalidades
  através de especificações formais (specs) antes de qualquer implementação de código.
---

# Metodologia SDD (Spec-Driven Development)

O **Spec-Driven Development (SDD)** é a prática de engenharia de software onde **nenhuma linha de código de produção é escrita** antes de uma especificação técnica detalhada, inequívoca e verificável ser criada e validada.

Em ambientes acadêmicos e corporativos modernos com assistência de IA, o SDD elimina retrabalho, alinha regras de negócio e garante que a arquitetura siga padrões sólidos de qualidade, segurança e usabilidade.

---

## 1. Princípios Fundamentais do SDD

1. **Zero Código Prematuro:** O modelo mental e as decisões de dados/segurança são definidos no texto e diagramas, não durante o `npm run dev`.
2. **Contratos Inegociáveis:** Assinaturas de funções, tipos de dados, retornos de API e políticas de banco (RLS) são contratos formais.
3. **Tratamento de Estados Obrigatório:** Toda tela ou fluxo de dados deve especificar quatro estados:
   - ⏳ **Loading:** Como o usuário percebe a espera.
   - ⚠️ **Error:** Mensagem amigável e ação de recuperação ("Tentar novamente").
   - 📭 **Empty:** Estado vazio orientador (ex: "Nenhum item cadastrado ainda").
   - ✅ **Success:** Apresentação clara do dado ou confirmação da ação.
4. **Segurança por Padrão (Security by Design):** Autorização nunca depende do front-end. O banco de dados (RLS) é a camada de verdade.
5. **Critérios de Aceite Verificáveis:** Cada funcionalidade deve ter critérios de teste claros (Gherkin/BDD ou checklist de validação).

---

## 2. Estrutura Padrão de Diretórios

```
projeto/
├── docs/                       # Visão macro, guias e contexto do negócio
│   ├── CONTEXTO_*.md           # Problema e escopo do negócio
│   ├── visao_projeto.md        # Resumo executivo, personas e limites do MVP
│   ├── arquitetura.md          # Visão arquitetural global e fluxos de dados
│   └── design.md               # Design tokens, tipografia, cores e padrões visuais
│
├── specs/                      # Especificações formais detalhadas (SDD)
│   ├── README.md               # Índice das especificações e ordem de implementação
│   ├── 01-auth-perfis.spec.md  # Autenticação, usuários e perfis
│   ├── 02-cardapio-crud.spec.md# Entidade principal / CRUD
│   ├── 03-pedidos-fluxo.spec.md# Transações, fila e regras de negócio
│   ├── 04-frontend-rotas.spec.md # Rotas, layouts e componentes
│   └── 05-banco-rls.spec.md    # Schema PostgreSQL, triggers e políticas RLS
```

---

## 3. Template Obrigatório de uma Spec (`*.spec.md`)

Toda spec criada sob esta metodologia deve conter:

```markdown
# SPEC-XX: [Nome do Módulo ou Funcionalidade]

## 1. Objetivo & Contexto
- Qual problema de negócio esta especificação resolve.
- Histórias de usuário associadas.

## 2. Modelo de Dados & Contratos
- Entidades envolvidas, tipos de dados, chaves primárias e estrangeiras.
- Validações de campos (NOT NULL, CHECK, limites).

## 3. Segurança & Permissões (RLS)
- Quem pode SELECT, INSERT, UPDATE, DELETE.
- Regra exata da política do banco.

## 4. Contratos de Serviços / Funções
- Assinatura das funções do serviço (parâmetros e retorno).
- Tratamento de exceções e erros.

## 5. Interface & Estados da UI
- Componentes responsáveis.
- Comportamento em: Loading, Error, Empty e Success.

## 6. Critérios de Aceitação & Testes Manuais
- Checklist de validação passo a passo para o desenvolvedor ou aluno testar.
```

---

## 4. Checklist de Execução SDD

Ao executar esta skill em um projeto:
- [ ] Ler todos os documentos de contexto originais em `docs/`.
- [ ] Criar ou atualizar os documentos de visão, arquitetura e design em `docs/`.
- [ ] Decompor o sistema em specs granulares numeradas em `specs/`.
- [ ] Garantir que cada spec seja autocontida e explicativa para estudantes.
- [ ] Disponibilizar um índice consolidado em `specs/README.md`.
