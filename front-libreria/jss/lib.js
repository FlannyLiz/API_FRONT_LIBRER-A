const API_URL = "http://localhost:3000/libros";

const formulario = document.getElementById("formaLibro");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
    const precio = document.getElementById("precio").value;

    const libro = {
        titulo: titulo,
        autor: autor,
        precio: Number(precio)
    };

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(libro)
        });

        if (!respuesta.ok) {
            throw new Error("Error al registrar el Libro");
        }

        const nuevoLibro = await respuesta.json();

        // Corrección de comillas para inyectar variables
        alert(`Libro "${nuevoLibro.titulo}" registrado correctamente`);
        
        formulario.reset();
        
    } catch (error) {
        console.error(error);
        alert("No fue posible registrar el Libro");
    }
});