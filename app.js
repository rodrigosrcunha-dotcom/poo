import { ApiService, Client } from './classes.js';
import { formatName, isValidEmail, getStats } from './utils.js';

// Configuração (Substitua pelo seu ID do CrudCrud)
const API_URL = "https://crudcrud.com/api/7bea0b3597f44b3fb9a38f19c4e93bcb/clients";
const api = new ApiService(API_URL);

// Seletores DOM
const form = document.querySelector('#clientForm');
const listElement = document.querySelector('#clientList');
const statsElement = document.querySelector('#stats');

// Função para renderizar a interface
async function refreshUI() {
    const clients = await api.getAll();
    
    // Atualiza Estatísticas (Funcional)
    const stats = getStats(clients);
    statsElement.textContent = `Total de clientes: ${stats.total}`;

    // Renderiza Lista
    listElement.innerHTML = clients.map(client => `
        <li>
            <div>
                <strong>${client.name}</strong><br>
                <small>${client.email}</small>
            </div>
            <button class="delete-btn" data-id="${client.id}">Excluir</button>
        </li>
    `).join('');

    // Adiciona eventos aos botões de excluir (Melhor manipulação do DOM)
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.onclick = () => handleDelete(btn.dataset.id);
    });
}

// Handler para exclusão
async function handleDelete(id) {
    if (confirm("Deseja realmente excluir?")) {
        await api.delete(id);
        refreshUI();
    }
}

// Event Listener do Formulário
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');

    if (!isValidEmail(emailInput.value)) {
        alert("E-mail inválido!");
        return;
    }

    const newClient = new Client(formatName(nameInput.value), emailInput.value);

    try {
        await api.create(newClient);
        form.reset();
        refreshUI();
    } catch (err) {
        console.error("Falha ao salvar:", err);
    }
});

// Inicialização
refreshUI();