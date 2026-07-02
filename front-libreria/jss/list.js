const API_URL = "http://localhost:3000/libros";

// El ID debe coincidir exactamente con el de tu HTML
const tablaLibros = document.getElementById("tabla-libros");

async function cargarLibros() {
    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) {
            throw new Error("Error al obtener libros");
        }
        
        const libros = await respuesta.json();

        tablaLibros.innerHTML = "";

        libros.forEach(libro => {
            tablaLibros.innerHTML += `
            <tr>
                <td>${libro.id}</td>
                <td>${libro.titulo}</td>
                <td>${libro.autor}</td>
                <td>$${libro.precio}</td>
            </tr>
            `;
        });
    } catch (error) {
        console.error(error);
        tablaLibros.innerHTML = `
        <tr>
            <td colspan="4">
                No fue posible cargar los libros
            </td>
        </tr>
        `;
    }
}

cargarLibros();