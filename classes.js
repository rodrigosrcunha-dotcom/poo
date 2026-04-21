export class Client {
    constructor(name, email, id = null) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
}

export class ApiService {
    constructor(endpoint) {
        this.url = endpoint;
    }

    async getAll() {
        const response = await fetch(this.url);
        const data = await response.json();
        // Mapeia o retorno da API para instâncias da classe Client
        return data.map(item => new Client(item.name, item.email, item._id));
    }

    async create(client) {
        const response = await fetch(this.url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: client.name, email: client.email })
        });
        return await response.json();
    }

    async delete(id) {
        return await fetch(`${this.url}/${id}`, { method: 'DELETE' });
    }
}