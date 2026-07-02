import { usuarios } from "./Usuario";

export class RepositorioUsuarios {
  private usuario: usuarios[] = [];
  private siguienteId = 1;

  listar(): usuarios[] {
    return this.usuario;
  }

  buscarPorId(id: number): usuarios | undefined {
    return this.usuario.find((usuarios) => usuarios.id === id);
  }

  agregar(nombre: string, Apellido: string, correo: string, numero_tel: string): usuarios {
    const usuario = new usuarios(this.siguienteId++, nombre, Apellido, correo, numero_tel);
    this.usuario.push(usuario);
    return usuario;
  }
  

  actualizar(
    id: number,
    nombre: string,
    apellido: string,
    correo: string,
    numero_tel: string
  ): usuarios | undefined {
    const usuarios = this.buscarPorId(id);
    if (!usuarios) return undefined;

    usuarios.nombre = nombre;
    usuarios.apellido = apellido;
    usuarios.correo = correo;
    usuarios.numero_tel = numero_tel;
    return usuarios;
  }

  eliminar(id: number): boolean {
    const indice = this.usuario.findIndex((usuarios) => usuarios.id === id);
    if (indice === -1) return false;

    this.usuario.splice(indice, 1);
    return true;
  }
}