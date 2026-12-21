-- CRM Mini ERP - estrutura do banco

create table public.clientes (
    id bigint generated always as identity primary key,
    nome text not null,
    email text,
    telefone text,
    empresa text,
    criado_em timestamptz not null default now()
);

create table public.leads (
    id bigint generated always as identity primary key,
    nome text not null,
    telefone text,
    origem text,
    etapa text not null default 'novo',
    valor_estimado numeric(10,2),
    proximo_contato date,
    criado_em timestamptz not null default now()
);

create table public.produtos (
    id bigint generated always as identity primary key,
    nome text not null,
    preco numeric(10,2) not null default 0,
    estoque int not null default 0,
    criado_em timestamptz not null default now()
);

create table public.pedidos (
    id bigint generated always as identity primary key,
    cliente_id bigint not null references public.clientes(id),
    produto_id bigint not null references public.produtos(id),
    quantidade int not null default 1,
    total numeric(10,2) not null default 0,
    criado_em timestamptz not null default now()
);

create table public.contas (
    id bigint generated always as identity primary key,
    descricao text not null,
    tipo text not null default 'receber',
    valor numeric(10,2) not null default 0,
    vencimento date,
    pago boolean not null default false,
    criado_em timestamptz not null default now()
);

-- Seguranca: RLS ligado em todas as tabelas
alter table public.clientes enable row level security;
alter table public.leads enable row level security;
alter table public.produtos enable row level security;
alter table public.pedidos enable row level security;
alter table public.contas enable row level security;

-- Permissoes de acesso
grant select, insert on public.clientes to anon;
grant select, insert, update on public.leads to anon;
grant select, insert, update on public.produtos to anon;
grant select, insert on public.pedidos to anon;
grant select, insert, update on public.contas to anon;

-- Politicas de leitura e escrita
create policy "leitura publica clientes" on public.clientes
for select to anon using (true);

create policy "cadastro publico clientes" on public.clientes
for insert to anon with check (true);

create policy "leitura publica leads" on public.leads
for select to anon using (true);

create policy "cadastro publico leads" on public.leads
for insert to anon with check (true);

create policy "atualizacao publica leads" on public.leads
for update to anon using (true) with check (true);

create policy "leitura publica produtos" on public.produtos
for select to anon using (true);

create policy "cadastro publico produtos" on public.produtos
for insert to anon with check (true);

create policy "atualizacao publica produtos" on public.produtos
for update to anon using (true) with check (true);

create policy "leitura publica pedidos" on public.pedidos
for select to anon using (true);

create policy "cadastro publico pedidos" on public.pedidos
for insert to anon with check (true);

create policy "leitura publica contas" on public.contas
for select to anon using (true);

create policy "cadastro publico contas" on public.contas
for insert to anon with check (true);

create policy "atualizacao publica contas" on public.contas
for update to anon using (true) with check (true);