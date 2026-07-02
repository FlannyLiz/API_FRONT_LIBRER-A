import express from "express";
import cors from "cors";

import { RepositorioLibros } from "./RepositorioLibros";
import { RepositorioUsuarios } from "./RepositorioUsuarios";

const app = express();
app.use(cors());
app.use(express.json());

const repoLibros = new RepositorioLibros();
const repoUsuarios = new RepositorioUsuarios();

app.get("/", (req, res) => {
  res.send("API Principal"); 
});

app.get("/libros", (req, res) => {
  res.json(repoLibros.listar());
});

app.get("/libros/:id", (req, res) => {
  const id = Number(req.params.id);
  const libro = repoLibros.buscarPorId(id);

  if (!libro) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }

  res.json(libro);
});

app.post("/libros", (req, res) => {
  const { titulo, autor, precio } = req.body;

  if (!titulo || !autor || precio === undefined) {
    return res.status(400).json({ error: "Faltan titulo, autor o precio" });
  }

  const libro = repoLibros.agregar(titulo, autor, Number(precio));
  res.status(201).json(libro);
});

app.put("/libros/:id", (req, res) => {
  const id = Number(req.params.id);
  const { titulo, autor, precio } = req.body;

  if (!titulo || !autor || precio === undefined) {
    return res.status(400).json({ error: "Faltan titulo, autor o precio" });
  }

  const libro = repoLibros.actualizar(id, titulo, autor, Number(precio));

  if (!libro) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }

  res.json(libro);
});

app.delete("/libros/:id", (req, res) => {
  const id = Number(req.params.id);
  const eliminado = repoLibros.eliminar(id);

  if (!eliminado) {
    return res.status(404).json({ error: "Libro no encontrado" });
  }

  res.status(204).send();
});

//Seccion-Usuarios

app.get("/Usuarios", (req, res) => {
  res.json(repoUsuarios.listar());
});

app.get("/Usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const Usuario = repoUsuarios.buscarPorId(id);

  if (!Usuario) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  res.json(Usuario);
});

app.post("/Usuarios", (req, res) => {
  const { nombre, apellido, correo, numero_tel } = req.body;

  if (!nombre || !apellido || !correo || !numero_tel === undefined) {
    return res.status(400).json({ error: "Faltan nombre, apellido, correo o numero de telefono" });
  }

  const usuario = repoUsuarios.agregar(nombre, apellido, correo, numero_tel);
  res.status(201).json(usuario);
});

app.put("/Usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nombre, apellido, correo, numero_tel } = req.body;

  if (!nombre || !apellido || !correo || numero_tel === undefined) {
    return res.status(400).json({ error: "Faltan nombre, apellido, correo o numero telefonico" });
  }

  const usuario = repoUsuarios.actualizar(id, nombre, apellido, correo, numero_tel);

  if (!usuario) {
    return res.status(404).json({ error: "usuario no encontrado" });
  }

  res.json(usuario);
});

app.delete("/Usuario/:id", (req, res) => {
  const id = Number(req.params.id);
  const eliminado = repoUsuarios.eliminar(id);

  if (!eliminado) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  res.status(204).send();
});

export default app;