// SUBSTITUA PELO SEU ENDPOINT DO CRUDCRUD
const API_URL = "https://crudcrud.com/api/SEU_ID_AQUI/users";

const clientForm = document.getElementById('clientForm');
const clientList = document.getElementById('clientList');

// Função para buscar e listar clientes (GET)
async function fetchClients() {
    try {
        const response = await fetch(API_URL);
        const clients = await response.json();
        renderClients(clients);
    } catch (error) {
        console.error("Erro ao buscar clientes:", error);
    }
}

// Função para renderizar a lista no HTML
function renderClients(clients) {
    clientList.innerHTML = '';
    clients.forEach(client => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>${client.name}</strong> - ${client.email}</span>
            <button class="delete-btn" onclick="deleteClient('${client._id}')">Excluir</button>
        `;
        clientList.appendChild(li);
    });
}

// Função para cadastrar novo cliente (POST)
clientForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    const newClient = { name, email };

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newClient)
        });
        
        clientForm.reset();
        fetchClients(); // Atualiza a lista
    } catch (error) {
        console.error("Erro ao cadastrar cliente:", error);
    }
});

// Função para excluir cliente (DELETE)
async function deleteClient(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        fetchClients(); // Atualiza a lista após excluir
    } catch (error) {
        console.error("Erro ao excluir cliente:", error);
    }
}

// Inicializa a lista ao carregar a página
fetchClients();