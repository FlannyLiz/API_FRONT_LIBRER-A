const API_URL = "http://localhost:3000/libros";
const formulario = document.getElementById("formaBorrar");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = document.getElementById("idBorrar").value;

    // Ventana de confirmación por seguridad
    const confirmar = confirm(`¿Estás seguro de que deseas eliminar el libro con ID ${id}?`);
    if (!confirmar) return;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("Error al eliminar el Libro");
        }

        // El método DELETE de tu API devuelve status 204 (Sin contenido), así que no parseamos JSON
        alert(`¡Libro con ID ${id} eliminado correctamente del sistema!`);
        formulario.reset();
        
    } catch (error) {
        console.error(error);
        alert("No fue posible eliminar el Libro. Verifica que el ID exista.");
    }
});