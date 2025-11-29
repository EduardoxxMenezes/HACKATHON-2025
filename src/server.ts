import AppDataSource from "./dataBase/dataSource";
import express, { Application, Request, Response } from "express";
import cors from "cors";
import path from "path";
import userRoutes from "./routes/userRoutes"; 
import companionRoutes from "./routes/companionRoutes";
import dotenv from "dotenv";


dotenv.config();

const app: Application = express();

app.use(cors({ origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://127.0.0.1:5501'], credentials: true }));
app.use(express.json({limit: '10mb'}));  
app.use(express.urlencoded({ limit: '10mb', extended: true })); 
app.use("/api", userRoutes);
app.use("/api", companionRoutes);
app.use(express.static('view'));
app.get('/teste-buscar', (req, res) => { res.sendFile(path.join(__dirname, '../index.html')); });

AppDataSource.initialize()
  .then(() => {
    app.listen(5500, () => {
      console.log("Servidor rodando 🚀");
      console.log("Porta: localhost:5500");
    });
    
    console.log("Iniciando Bot WhatsApp...");
    // startWhatsApp();
  
  })
  .catch((error) => {
    console.error("Erro ao inicializar o banco de dados:", error);
  });