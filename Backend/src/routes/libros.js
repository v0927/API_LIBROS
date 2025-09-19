import express from "express";
import Libro from "../models/Libro.js";

const router = express.Router();

//crear un nuevo libro
router.post("/new", async (req, res) => {
    const libro = new Libro ({
        titulo: req.body.titulo,
        autor: req.body.autor
    });
    try { 
        await libro.save();
        res.json(libro);
    } catch (error) {
        res.status(500).send("Error al guardar el libro");
    }
});

//consultar el listado de libros
router.get("/", async (req, res) => {
    try {
        const libros = await Libro.find();
        res.json(libros);
    } catch (error) {
        res.status(500).send("Error al obtener los libros");
    }
});

//consultar un libro por su id
router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const libro = await Libro.findById(id);
        if (libro) {
            res.json(libro);
        } else{
            res.status(400).send("Libro no encontrado");
        }
    } catch (error) {
        res.status(500).send("Error al buscar el libro");
    }
});

//buscar libro por titulo
router.get("/search/:titulo", async(req, res) => {
    try {
        const titulo = req.params.titulo;
        const libro =  await Libro.find({ titulo: titulo });
          if (libro) {
            res.json(libro);
        } else{
            res.status(404).send("No se encontraron libros por este titulo");
        }
    } catch (error) {
        res.status(500).send("Error al buscar el titulo del libro");
    }
});

//actualizar un libro por su id
router.put("/:id", async(req, res) => {
    try {
        const id = req.params.id;
        const datosActualizados = {
            titulo: req.body.titulo,
            autor: req.body.autor
        };
        const libro = await Libro.findByIdAndUpdate(id, datosActualizados,{new: true, runValidators: true});
        if (!libro){
            res.send("Libro no encontrado")
        } else {
            res.status(200).send(libro);
        }
    } catch (error) {
        res.status(500).send("Error al actualizar el libro");
    }
});

//eliminar un libro por su id
router.delete("/:id", async(req, res) => {
    try {
        const id = req.params.id;
        const libro = await Libro.findByIdAndDelete(id);
        if(libro){
            res.send("Libro eliminado")
        } else {
            res.status(404).send("Libro no encontrado");
        }
    } catch (error) {
        res.status(500).send("Error al eliminar el lirbo");
    }
});

export default router;
