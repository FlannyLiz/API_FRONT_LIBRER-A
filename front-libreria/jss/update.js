const API_URL = "http://localhost:3000/libros";
const formulario = document.getElementById("formaActualizar");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = document.getElementById("id").value;
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
    const precio = document.getElementById("precio").value;

    const libroActualizado = {
        titulo: titulo,
        autor: autor,
        precio: Number(precio)
    };

    try {
        // En el método PUT, el ID viaja en la URL
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(libroActualizado)
        });

        if (!respuesta.ok) {
            throw new Error("Error al actualizar el Libro");
        }

        const libro = await respuesta.json();

        alert(`¡Éxito! El libro "${libro.titulo}" ha sido actualizado.`);
        formulario.reset();
        
    } catch (error) {
        console.error(error);
        alert("No fue posible actualizar el Libro. Verifica que el ID exista.");
    }
});