const SUPABASE_URL = "https://xcjqxzyzmlrpyouwezme.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjanF4enl6bWxycHlvdXdlem1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3MDk3OTYsImV4cCI6MjExMjI4NTc5Nn0.aM1b3AVl58WNjH4__YJAZXK0Aej0fqBLg6NOelZ3u3s";

async function buscarClientes() {
    const resposta = await fetch(`${SUPABASE_URL}/rest/v1/clientes?select=*`, {
        headers: {
            "apikey": SUPABASE_KEY
        }
    });

    const clientes = await resposta.json();
    const lista = document.getElementById("lista-clientes");

    clientes.forEach(cliente => {
        const item = document.createElement("li");
        item.textContent = `${cliente.nome} - ${cliente.empresa}`;
        lista.appendChild(item);
    });

    document.getElementById("total-clientes").textContent = clientes.length;
}

buscarClientes();

async function buscarLeads() {
    const resposta = await fetch(`${SUPABASE_URL}/rest/v1/leads?select=*`, {
        headers: {
            "apikey": SUPABASE_KEY
        }
    });

    const leads = await resposta.json();
    const lista = document.getElementById("lista-leads");


    leads.forEach(lead => {
        const item = document.createElement("li");
        item.textContent = `${lead.nome} - retorno: ${lead.proximo_contato} `;

        const seletor = document.createElement("select");
        ["novo", "em conversa", "agendado", "fechou"].forEach(etapa => {
            const opcao = document.createElement("option");
            opcao.value = etapa;
            opcao.textContent = etapa;
            if (etapa === lead.etapa) opcao.selected = true;
            seletor.appendChild(opcao);
        });

        seletor.addEventListener("change", async () => {
            await fetch(`${SUPABASE_URL}/rest/v1/leads?id=eq.${lead.id}`, {
                method: "PATCH",
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ etapa: seletor.value })
            });
        });

        item.appendChild(seletor);
        lista.appendChild(item);
    });


    document.getElementById("total-leads").textContent = leads.length;

    const hoje = new Date().toISOString().slice(0, 10);
    const retornos = leads.filter(lead => lead.proximo_contato === hoje);
    document.getElementById("retornos-hoje").textContent = retornos.length;
}

buscarLeads();

const formCliente = document.getElementById("form-cliente");

formCliente.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novoCliente = {
        nome: document.getElementById("cliente-nome").value,
        empresa: document.getElementById("cliente-empresa").value,
        telefone: document.getElementById("cliente-telefone").value
    };

    await fetch(`${SUPABASE_URL}/rest/v1/clientes`, {
        method: "POST",
        headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoCliente)
    });

    formCliente.reset();
    location.reload();
});

const formLead = document.getElementById("form-lead");

formLead.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novoLead = {
        nome: document.getElementById("lead-nome").value,
        telefone: document.getElementById("lead-telefone").value,
        origem: document.getElementById("lead-origem").value,
        proximo_contato: document.getElementById("lead-retorno").value || null
    };

    await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
        method: "POST",
        headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoLead)
    });

    formLead.reset();
    location.reload();
});

async function buscarProdutos() {
    const resposta = await fetch(`${SUPABASE_URL}/rest/v1/produtos?select=*`, {
        headers: {
            "apikey": SUPABASE_KEY
        }
    });

    const produtos = await resposta.json();
    const lista = document.getElementById("lista-produtos");

    produtos.forEach(produto => {
        const item = document.createElement("li");
        item.textContent = `${produto.nome} - R$ ${produto.preco} - estoque: ${produto.estoque}`;
        lista.appendChild(item);
    });
}

buscarProdutos();

const formProduto = document.getElementById("form-produto");

formProduto.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novoProduto = {
        nome: document.getElementById("produto-nome").value,
        preco: Number(document.getElementById("produto-preco").value) || 0,
        estoque: Number(document.getElementById("produto-estoque").value) || 0
    };

    await fetch(`${SUPABASE_URL}/rest/v1/produtos`, {
        method: "POST",
        headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoProduto)
    });

    formProduto.reset();
    location.reload();
});