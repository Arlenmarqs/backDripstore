
import express from "express"
import dotenv from "dotenv"
import pkg from 'pg'
import bodyParser from 'body-parser'
import statusRoutes from "./routes/statusRoutes.js"

dotenv.config()
const app = express() 
const PORT= process.env.PORT
app.use(bodyParser.json())
const { Pool } = pkg

const db = new Pool ({
    connectionString:process.env.DATABASE_URL
})

app.use("/status", statusRoutes);
app.use(express.json());

app.listen(3000,()=> {
    console.log(`Aplicação rodando na porta ${3000}`);
})