import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./auth.js";
import cursoRoutes from "./cursos.js"; // se tiver
import turmaRoutes from "./turmas.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/cursos", cursoRoutes);
app.use("/api/turmas", turmaRoutes);

app.listen(5000, () => console.log("Servidor rodando na porta 5000"));
