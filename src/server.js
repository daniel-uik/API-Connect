const express = require("express");
const dotenv = require("dotenv");
const usersRoutes = require("./routes/usersRoutes");

dotenv.config();

const app = express();

// Middleware responsável por interpretar JSON
app.use(express.json());
app.use("/usuarios", usersRoutes);

// Rota inicial para teste da API
app.get("/", (req, res) => {
    res.status(200).json({
        mensagem: "API Connect funcionando!"
    });
});

// Porta definida no .env ou 3000 como padrão
const PORT = process.env.PORT || 3000;

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});

