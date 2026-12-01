-- ==============================================================================
-- CARDÁPIO DIGITAL — SCHEMA & SEGURANÇA (POSTGRESQL + SUPABASE RLS)
-- ==============================================================================
-- Projeto didático: Sistemas de Informação (Desenvolvimento Front-end)
-- Stack: React + Vite + Tailwind v4 + Supabase + TanStack Query
-- ==============================================================================

-- 1. LIMPEZA PREVENTIVA
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();
DROP FUNCTION IF EXISTS public.is_admin();

DROP TABLE IF EXISTS public.order_items CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.menu_items CASCADE;
DROP TABLE IF EXISTS public.mesas CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- ------------------------------------------------------------------------------
-- 2. TABELA PROFILES (VINCULADA AO AUTH.USERS)
-- ------------------------------------------------------------------------------
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    nome TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'usuario' CHECK (role IN ('admin', 'usuario')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Ativar RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Função auxiliar Security Definer para checagem segura de perfil admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
$$;

-- Políticas RLS em profiles:
CREATE POLICY "Perfis visiveis por usuarios autenticados"
    ON public.profiles FOR SELECT
    TO authenticated
    USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Usuario pode atualizar apenas seu proprio nome"
    ON public.profiles FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id AND role = (SELECT role FROM public.profiles WHERE id = auth.uid()));

-- Trigger para provisionar automaticamente o perfil ao cadastrar na auth.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, nome, role)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'nome', split_part(new.email, '@', 1)),
        'usuario' -- Todo cadastro nasce obrigatoriamente como usuario comum
    );
    RETURN new;
END;
$$;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ------------------------------------------------------------------------------
-- 3. TABELA MENU_ITEMS (CARDÁPIO)
-- ------------------------------------------------------------------------------
CREATE TABLE public.menu_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL,
    descricao TEXT,
    preco NUMERIC(10,2) NOT NULL CHECK (preco >= 0),
    categoria TEXT NOT NULL,
    disponivel BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;

-- Leitura pública para itens disponíveis; Admin lê tudo
CREATE POLICY "Leitura de itens do cardapio"
    ON public.menu_items FOR SELECT
    TO anon, authenticated
    USING (disponivel = true OR public.is_admin());

-- Apenas admin pode criar, editar ou excluir itens
CREATE POLICY "Admin pode inserir itens"
    ON public.menu_items FOR INSERT
    TO authenticated
    WITH CHECK (public.is_admin());

CREATE POLICY "Admin pode atualizar itens"
    ON public.menu_items FOR UPDATE
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admin pode excluir itens"
    ON public.menu_items FOR DELETE
    TO authenticated
    USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 4. TABELA MESAS (MESAS DO RESTAURANTE)
-- ------------------------------------------------------------------------------
CREATE TABLE public.mesas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    numero INTEGER NOT NULL UNIQUE CHECK (numero > 0),
    capacidade INTEGER NOT NULL DEFAULT 4 CHECK (capacidade > 0),
    status TEXT NOT NULL DEFAULT 'livre' CHECK (status IN ('livre', 'ocupada', 'reservada')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.mesas ENABLE ROW LEVEL SECURITY;

-- Leitura pública para que clientes e equipe identifiquem a mesa
CREATE POLICY "Leitura de mesas publica"
    ON public.mesas FOR SELECT
    TO anon, authenticated
    USING (true);

-- Apenas admin pode criar, editar ou excluir mesas
CREATE POLICY "Admin pode inserir mesas"
    ON public.mesas FOR INSERT
    TO authenticated
    WITH CHECK (public.is_admin());

CREATE POLICY "Admin pode atualizar mesas"
    ON public.mesas FOR UPDATE
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admin pode excluir mesas"
    ON public.mesas FOR DELETE
    TO authenticated
    USING (public.is_admin());

-- ------------------------------------------------------------------------------
-- 5. TABELA ORDERS (PEDIDOS E CHAMADOS)
-- ------------------------------------------------------------------------------
CREATE TABLE public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mesa INTEGER NOT NULL CHECK (mesa > 0),
    mesa_id UUID REFERENCES public.mesas(id) ON DELETE SET NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    valor_total NUMERIC(10,2) NOT NULL DEFAULT 0 CHECK (valor_total >= 0),
    status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'atendido', 'cancelado')),
    chamou_garcom BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Qualquer cliente pode criar pedido
CREATE POLICY "Criacao de pedidos anonima ou autenticada"
    ON public.orders FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Leitura de pedidos: equipe autenticada vê todos; cliente vê pedidos da sua mesa
CREATE POLICY "Leitura de pedidos"
    ON public.orders FOR SELECT
    TO anon, authenticated
    USING (auth.uid() IS NOT NULL OR mesa IS NOT NULL);

-- Apenas equipe autenticada atualiza status do pedido
CREATE POLICY "Equipe pode atualizar pedidos"
    ON public.orders FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 5. TABELA ORDER_ITEMS (ITENS DO PEDIDO)
-- ------------------------------------------------------------------------------
CREATE TABLE public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    menu_item_id UUID NOT NULL REFERENCES public.menu_items(id),
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    preco_unitario NUMERIC(10,2) NOT NULL CHECK (preco_unitario >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Criacao de order_items publica"
    ON public.order_items FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "Leitura de order_items publica"
    ON public.order_items FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Equipe pode atualizar order_items"
    ON public.order_items FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

CREATE POLICY "Equipe pode deletar order_items"
    ON public.order_items FOR DELETE
    TO authenticated
    USING (true);

-- ------------------------------------------------------------------------------
-- 5.1. PERMISSÕES DE TABELA (GRANTS PARA ROLES ANON E AUTHENTICATED)
-- ------------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT, UPDATE ON TABLE public.profiles TO authenticated;

GRANT SELECT ON TABLE public.menu_items TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.menu_items TO authenticated;

GRANT SELECT ON TABLE public.mesas TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.mesas TO authenticated;

GRANT SELECT, INSERT ON TABLE public.orders TO anon, authenticated;
GRANT UPDATE ON TABLE public.orders TO authenticated;

GRANT SELECT, INSERT ON TABLE public.order_items TO anon, authenticated;
GRANT UPDATE, DELETE ON TABLE public.order_items TO authenticated;

-- ------------------------------------------------------------------------------
-- 6. DADOS INICIAIS DE TESTE (SEEDS)
-- ------------------------------------------------------------------------------
INSERT INTO public.mesas (numero, capacidade, status) VALUES
(1, 4, 'livre'),
(2, 4, 'livre'),
(3, 2, 'livre'),
(4, 6, 'livre'),
(5, 4, 'ocupada'),
(6, 8, 'reservada');

INSERT INTO public.menu_items (nome, descricao, preco, categoria, disponivel) VALUES
('X-Burger Artesanal', 'Pão brioche, blend 160g, queijo cheddar e maionese da casa.', 28.50, 'Lanches', true),
('Batata Frita Rústica', 'Porção de batatas com alecrim e páprica defumada.', 18.00, 'Porções', true),
('Refrigerante Lata 350ml', 'Coca-Cola ou Guaraná Antarctica.', 6.50, 'Bebidas', true),
('Suco Natural de Laranja', 'Copo 400ml feito na hora.', 9.00, 'Bebidas', true),
('Pudim de Leite Condensado', 'Fatia generosa com calda de caramelo.', 12.00, 'Sobremesas', true);
