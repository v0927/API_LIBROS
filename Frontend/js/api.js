const API_URL = "http://localhost:3000/libros";

//crear un libro
export async function crearLibro (titulo, autor) {
    const res = await fetch(`${API_URL}/new`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({titulo, autor})
    });
    return res.json();
}

//obtener todos los libros
export async function obtenerLibros() {
    const res = await fetch(API_URL);
    return res.json();
}

//funcion eliminar libro por id
export async function eliminarLibro(id){
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    if(!res.ok) throw Error("Error al eliminar el lirbo");
    return res.text();
}

//funcion buscar libro por id
export async function buscarLibro (id) {
    const res = await fetch(`${API_URL}/${id}`);
    if(!res.ok) throw new Error("Libro no encontrado");
    return res.json();
}

//buscar libro por titulo
export async function buscarLibroTitulo(titulo) {
    const res = await fetch(`${API_URL}/search/${titulo}`);
    if (!res.ok) throw Error("Error al buscar libros");
    return res.json();
}

//actualizar libro por id
export async function actualizarLibro(id, titulo, autor) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({titulo, autor})
    });
    if (!res.ok) throw Error("Error al actualizar el libro");
    return res.json();
}