import { 
    crearLibro, 
    obtenerLibros, 
    eliminarLibro, 
    buscarLibro,
    buscarLibroTitulo,
    actualizarLibro
 } from "./api.js";

const form = document.getElementById("form-libro");
const listaLibros = document.getElementById("lista-libros");
const btnBuscar = document.getElementById("btn-buscar");
const bsucarId = document.getElementById("buscar-id");
const resultadoBusqueda = document.getElementById("resultado-busqueda");

const buscarTitulo = document.getElementById("buscar-titulo");
const btnBuscarTitulo = document.getElementById("btn-buscar-titulo");
const resultadoTitulo = document.getElementById("resultado-titulo");

const actualizarId = document.getElementById("actualizar-id");
const actualizarTitulo = document.getElementById("actualizar-titulo");
const actualizarAutor = document.getElementById("actualizar-autor");
const btnActualizarLibro = document.getElementById("btn-actualizar");
const resultadoActualizar = document.getElementById("resultado-actualizar");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();

    await crearLibro(titulo, autor);
    form.reset();
    cargarLibros();
});

async function cargarLibros() {
    const libros = await obtenerLibros();
    listaLibros.innerHTML = "";

    if (libros.length === 0) {
        listaLibros.innerHTML = "<li>No hay libros registrados</li>";
        return;
    }

    libros.forEach((libro) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span><strong>${libro.titulo}</strong> - ${libro.autor} - ${libro._id}</span>
            <button data-id="${libro.id}">Eliminar</button>
            `;
        //eliminar libro
        li.querySelector("button").addEventListener("click", async () => {
          if(confirm("¿Seguro quieres eliminar el libro?")) {
            await eliminarLibro(libro._id);
            cargarLibros();
          }
        });
        listaLibros.appendChild(li);
    });
}

//buscar libro por id
btnBuscar.addEventListener("click", async () => {
    const id = bsucarId.value.trim();
    if (!id) return alert("Ingresa un ID valido");

    try {
        const libro = await buscarLibro(id);
        resultadoBusqueda.innerHTML = `
            <p><stron>Titulo</stron> ${libro.titulo}</p>
            <P><strong>Autor</strong> ${libro.autor}</P>
        `;
    } catch (error) {
        resultadoBusqueda.innerHTML = `
            <p style="color:red">${error.message}</p>
        `;
    }
});

//buscar por titulo
btnBuscarTitulo.addEventListener("click", async () => {
    const titulo = buscarTitulo.value.trim();
    if (!titulo) return alert("Ingrese un titulo");

    try {
        const libro = await buscarLibroTitulo(titulo);
        resultadoTitulo.innerHTML = "";

        if (libro.length === 0) {
            resultadoTitulo.innerHTML = "<li>No se encontraron libros</li>";
            return;
        }

        libro.forEach((libro) => {
            const li = document.createElement("li");
            li.textContent = `${libro.titulo} - ${libro.autor}`;
            resultadoTitulo.appendChild(li);
        });
    } catch (error) {
        resultadoTitulo.innerHTML = `<li style="color:red">${error.message}</li>`;
    }
});

//actualizar libro por id
btnActualizarLibro.addEventListener("click", async () => {
    const id = actualizarId.value.trim();
    if (!id) return alert("Ingrese un id válido");

    const nuevoTitulo = actualizarTitulo.value.trim();
    const nuevoAutor = actualizarAutor.value.trim();

    if (!nuevoTitulo || !nuevoAutor) {
        return alert("Complete todos los campos");
    }

    try {
        const libroActualizado = await actualizarLibro(id, nuevoTitulo, nuevoAutor);

        resultadoActualizar.innerHTML = `
            <h3>Libro actualizado exitosamente</h3>
            <P><strong>Titulo:</strong> ${libroActualizado.titulo}</P>
            <P><strong>Autor:</strong> ${libroActualizado.autor}</P>
        `;
         
        cargarLibros();

    } catch (error) {
        resultadoActualizar.innerHTML = `<p style="color:red">${error.message}</p>`
    }
});


document.addEventListener("DOMContentLoaded", cargarLibros);

