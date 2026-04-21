// Função pura para formatar nomes (Capitalize)
export const formatName = (name) => 
    name.trim().split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');

// Função para validar e-mail simples
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Programação Funcional: Redutor para estatísticas
export const getStats = (clients) => {
    return clients.reduce((acc, client) => {
        acc.total++;
        return acc;
    }, { total: 0 });
};