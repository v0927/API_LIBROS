import express from "express"; 
import cors from "cors";
import dotenv from "dotenv";
import librosRoutes from "./routes/libros.js";
import connectDB from "./config/db.js";

dotenv.config(); //configuracion de variables de entorno

const app = express(); //instancias de express para usar sus metodos

app.use(express.json()); //configuracion de middleware para json

app.use(cors()); //configuracion de cors

connectDB();

//Rutas
app.get("/", (req, res) => {
    res.send("Bienvenido a la API de libros");
});

app.use("/libros", librosRoutes);

//Puerto
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}/`);
});
