// imports
import express from "express";
import { fileURLToPath } from "node:url";
// Importando a função do seu outro arquivo (ajuste o nome do arquivo se necessário)
import { manipuladorLeads } from "./seuArquivoDeLogica.js"; 

// conf do serv
export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// novo - fz back ver front
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));
app.use(express.static(pastaFront));

// rotas
// 1 - bem vindo - lp
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

// 2 - post do leads
app.post("/inscrever", async (req, res) => {
    try {
        const lead = await manipuladorLeads(req.body);
        res.status(201).json({ 
            mensagem: "Cadastro realizado com sucesso",
            dados: lead
        });
    } catch (error) {
        res.status(400).json({ erro: error.message });
    } 
}); 

// funcoes auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
}); 
