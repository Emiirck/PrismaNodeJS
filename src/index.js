const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

app.use(express.json());

app.get('/tareas', async (req, res) => {
  const tareas = await prisma.tarea.findMany({ orderBy: { id: 'asc' } });
  res.json(tareas);
});

app.get('/tareas/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const tarea = await prisma.tarea.findUnique({ where: { id } });
  if (!tarea) return res.status(404).json({ message: 'Tarea no encontrada' });
  res.json(tarea);
});

app.post('/tareas', async (req, res) => {
  const { titulo, descripcion = null, completada = false } = req.body;
  if (!titulo) return res.status(400).json({ message: 'El campo "titulo" es obligatorio' });

  await prisma.tarea.create({ data: { titulo, descripcion, completada } });
  const tareas = await prisma.tarea.findMany({ orderBy: { id: 'asc' } });
  res.status(201).json(tareas);
});

app.put('/tareas/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { titulo, descripcion, completada } = req.body;
  const existe = await prisma.tarea.findUnique({ where: { id } });
  if (!existe) return res.status(404).json({ message: 'Tarea no encontrada' });

  const tarea = await prisma.tarea.update({
    where: { id },
    data: { titulo, descripcion, completada }
  });
  res.json(tarea);
});

app.delete('/tareas/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const existe = await prisma.tarea.findUnique({ where: { id } });
  if (!existe) return res.status(404).json({ message: 'Tarea no encontrada' });

  await prisma.tarea.delete({ where: { id } });
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
