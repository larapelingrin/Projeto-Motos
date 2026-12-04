// imports
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// configurações de caminho
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); 

const caminhoDadosLeads = path.join(__dirname, "..", "BD", "tabela_leads.json");
const caminhoDadosManutencao = path.join(__dirname, "..", "BD", "tabela_manutencao.json"); 
export async function listarTodos(caminho = caminhoDadosLeads) {
    try {
        const conteudo = await fs.readFile(caminho, 'utf-8');
        return JSON.parse(conteudo);
    } catch (erro) {
        return [];
    }
}

export async function salvarTodos(cadastros, caminho = caminhoDadosLeads) {
    await fs.writeFile(caminho, JSON.stringify(cadastros, null, 2), 'utf-8');
}

export async function manipuladorLeads(dados) {
    const leads = await listarTodos(caminhoDadosLeads);
    
    const lead = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email
    };

    leads.push(lead); 
    await salvarTodos(leads, caminhoDadosLeads); 
    
    return lead;
}

export async function manipuladorManutencao(dados) {
    const manutencoes = await listarTodos(caminhoDadosManutencao);
    
    const manutencao = {
        id: randomUUID(),
        nome: dados.nome, 
        descricao: dados.descricao || "" 
    };

    manutencoes.push(manutencao);
    await salvarTodos(manutencoes, caminhoDadosManutencao);
    
    return manutencao;
}
