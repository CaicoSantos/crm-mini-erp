const SUPABASE_URL = "https://xcjqxzyzmlrpyouwezme.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjanF4enl6bWxycHlvdXdlem1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3MDk3OTYsImV4cCI6MjExMjI4NTc5Nn0.aM1b3AVl58WNjH4__YJAZXK0Aej0fqBLg6NOelZ3u3s";
let clientesGlobais = [];
let produtosGlobais = [];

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

    clientesGlobais = clientes;
    const seletorCliente = document.getElementById("pedido-cliente");
    clientes.forEach(cliente => {
        const opcao = document.createElement("option");
        opcao.value = cliente.id;
        opcao.textContent = cliente.nome;
        seletorCliente.appendChild(opcao);
    });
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

    produtosGlobais = produtos;
    const seletorProduto = document.getElementById("pedido-produto");
    produtos.forEach(produto => {
        const opcao = document.createElement("option");
        opcao.value = produto.id;
        opcao.textContent = produto.nome;
        seletorProduto.appendChild(opcao);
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

async function buscarPedidos() {
    const resposta = await fetch(`${SUPABASE_URL}/rest/v1/pedidos?select=*,clientes(nome),produtos(nome)`, {
        headers: {
            "apikey": SUPABASE_KEY
        }
    });

    const pedidos = await resposta.json();
    const lista = document.getElementById("lista-pedidos");

    pedidos.forEach(pedido => {
        const item = document.createElement("li");
        item.textContent = `${pedido.clientes.nome} comprou ${pedido.quantidade}x ${pedido.produtos.nome} - total R$ ${pedido.total}`;
        lista.appendChild(item);
    });
}

buscarPedidos();

const formPedido = document.getElementById("form-pedido");

formPedido.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const clienteId = Number(document.getElementById("pedido-cliente").value);
    const produtoId = Number(document.getElementById("pedido-produto").value);
    const quantidade = Number(document.getElementById("pedido-quantidade").value) || 1;

    const produto = produtosGlobais.find(p => p.id === produtoId);

    if (quantidade > produto.estoque) {
        alert("Estoque insuficiente");
        return;
    }

    const total = produto.preco * quantidade;

    await fetch(`${SUPABASE_URL}/rest/v1/pedidos`, {
        method: "POST",
        headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            cliente_id: clienteId,
            produto_id: produtoId,
            quantidade: quantidade,
            total: total
        })
    });

    await fetch(`${SUPABASE_URL}/rest/v1/produtos?id=eq.${produtoId}`, {
        method: "PATCH",
        headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ estoque: produto.estoque - quantidade })
    });

    const cliente = clientesGlobais.find(c => c.id === clienteId);

    await fetch(`${SUPABASE_URL}/rest/v1/contas`, {
        method: "POST",
        headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            descricao: `Pedido de ${cliente.nome}`,
            tipo: "receber",
            valor: total
        })
    });

    location.reload();
});

async function buscarContas() {
    const resposta = await fetch(`${SUPABASE_URL}/rest/v1/contas?select=*&order=vencimento.asc`, {
        headers: {
            "apikey": SUPABASE_KEY
        }
    });

    const contas = await resposta.json();
    const lista = document.getElementById("lista-contas");

    contas.forEach(conta => {
        const item = document.createElement("li");
        const status = conta.pago ? "pago" : "pendente";
        item.textContent = `${conta.descricao} - ${conta.tipo} R$ ${conta.valor} - vence ${conta.vencimento || "sem data"} - ${status} `;

        if (!conta.pago) {
            const botao = document.createElement("button");
            botao.textContent = "Marcar pago";
            botao.addEventListener("click", async () => {
                await fetch(`${SUPABASE_URL}/rest/v1/contas?id=eq.${conta.id}`, {
                    method: "PATCH",
                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ pago: true })
                });
                location.reload();
            });
            item.appendChild(botao);
        }

        lista.appendChild(item);
    });
}

buscarContas();

const formConta = document.getElementById("form-conta");

formConta.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novaConta = {
        descricao: document.getElementById("conta-descricao").value,
        tipo: document.getElementById("conta-tipo").value,
        valor: Number(document.getElementById("conta-valor").value) || 0,
        vencimento: document.getElementById("conta-vencimento").value || null
    };

    await fetch(`${SUPABASE_URL}/rest/v1/contas`, {
        method: "POST",
        headers: {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novaConta)
    });

    formConta.reset();
    location.reload();
});