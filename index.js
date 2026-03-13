const express = require("express")
const app = express()

const controller = require("./controller/controller")

app.use("/", controller)

app.listen(3055, () => {
    console.log("Servidor rodando na porta 3055")
})