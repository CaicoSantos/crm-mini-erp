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
        item.textContent = `${lead.nome} - ${lead.etapa} - retorno: ${lead.proximo_contato}`;
        lista.appendChild(item);
    });
}

buscarLeads();
