// Importando as bibliotecas
const express = require("express")
const cors = require("cors")

// Inicializando o aplicativo
const app = express()
const PORTA = 3000 // A porta que sua API vai rodar

// Configurando o CORS para permitir que o frontend acesse a API
app.use(cors())

// Permitindo que a API entenda requisições no formato JSON
app.use(express.json())

// Criando uma rota simples de teste
app.get("/api/status", (req, res) => {
  res.json({
    mensagem: "Olá do Backend! A API está funcionando perfeitamente.",
    status: "OK",
  })
})

// Iniciando o servidor
app.listen(PORTA, () => {
  console.log(`🚀 Servidor rodando na porta ${PORTA}`)
})
