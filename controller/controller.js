const express = require("express")
const router = express.Router()

// Rota /usuario
router.get("/usuario", (req, res) => {
    const usuarios = [
        { id: 1, nome: "Carlos", rg: "1234567" },
        { id: 2, nome: "Maria", rg: "9876543" }
    ]
    res.json(usuarios)
})

// Rota /site
router.get("/site", (req, res) => {
    res.send("Bem-vindo ao servidor Node.js\nEste é um exemplo de rota simples.")
})

// Rota /calculo/:valor
router.get("/calculo/:valor", (req, res) => {
    const valor = parseInt(req.params.valor)
    const resultado = valor * valor
    res.send(`O valor ${valor} elevado ao quadrado é ${resultado}`)
})

module.exports = router