# CRM Mini ERP

Sistema de gestão para pequeno negócio: clientes, leads com funil de vendas,
produtos, pedidos com baixa de estoque e financeiro.

## O problema

Pequeno negócio perde cliente porque o acompanhamento fica na planilha
e no esquecimento. Este sistema organiza o funil, avisa o retorno do dia
e amarra venda, estoque e conta a receber num lugar só.

## Funcionalidades

- Dashboard com KPIs: clientes, leads e retornos de hoje
- Cadastro e listagem de clientes
- Leads com funil: novo, em conversa, agendado, fechou
- Produtos com preço e estoque
- Pedidos com validação e baixa automática de estoque
- Financeiro: contas a receber e a pagar, com lançamento automático da venda

## Stack

- HTML, CSS e JavaScript puro, sem framework
- Supabase (PostgreSQL) com Row Level Security
- API REST via fetch

## Como rodar

1. Clone o repositório
2. Crie um projeto no Supabase e rode os scripts da pasta `sql`
3. Coloque a URL e a chave anon em `src/js/script.js`
4. Abra o `index.html` no navegador

## Próximos passos

- Autenticação de usuários
- Importação de planilha
- Docker e testes automatizados