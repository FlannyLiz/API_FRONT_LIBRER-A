import { Libro } from "./Libro";

export class RepositorioLibros {
  private libros: Libro[] = [];
  private siguienteId = 1;

  listar(): Libro[] {
    return this.libros;
  }

  buscarPorId(id: number): Libro | undefined {
    return this.libros.find((libro) => libro.id === id);
  }

  agregar(titulo: string, autor: string, precio: number): Libro {
    const libro = new Libro(this.siguienteId++, titulo, autor, precio);
    this.libros.push(libro);
    return libro;
  }

  actualizar(
    id: number,
    titulo: string,
    autor: string,
    precio: number
  ): Libro | undefined {
    const libro = this.buscarPorId(id);
    if (!libro) return undefined;

    libro.titulo = titulo;
    libro.autor = autor;
    libro.precio = precio;
    return libro;
  }

  eliminar(id: number): boolean {
    const indice = this.libros.findIndex((libro) => libro.id === id);
    if (indice === -1) return false;

    this.libros.splice(indice, 1);
    return true;
  }
}