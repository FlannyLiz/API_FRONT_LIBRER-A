const API_URL = "http://localhost:3000/libros";
const formulario = document.getElementById("formaBuscar");
const resultadoTabla = document.getElementById("resultadoTabla");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = document.getElementById("idBuscar").value;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`);

        if (respuesta.status === 404) {
            resultadoTabla.innerHTML = `<tr><td colspan="4">Libro no encontrado</td></tr>`;
            return;
        }

        if (!respuesta.ok) {
            throw new Error("Error al buscar el libro");
        }

        const libro = await respuesta.json();

        resultadoTabla.innerHTML = `
            <tr>
                <td>${libro.id}</td>
                <td>${libro.titulo}</td>
                <td>${libro.autor}</td>
                <td>$${libro.precio}</td>
            </tr>
        `;
        
    } catch (error) {
        console.error(error);
        alert("Ocurrió un error al conectar con el servidor.");
    }
});