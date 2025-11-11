const express = require('express');
const router = express.Router();

// Mostrar todas las tareas
router.get('/', (req, res) => {
  req.db.query('SELECT * FROM todos', (err, results) => {
    if (err) return res.status(500).send('Error en la base de datos');
    res.render('index', { todos: results });
  });
});

// Agregar una tarea
router.post('/add', (req, res) => {
  const { tarea } = req.body;
  if (!tarea) return res.redirect('/');
  req.db.query('INSERT INTO todos (tarea) VALUES (?)', [tarea], (err) => {
    if (err) return res.status(500).send('Error al agregar tarea');
    res.redirect('/');
  });
});

// Marcar como completada
router.post('/done/:id', (req, res) => {
  const { id } = req.params;
  req.db.query('UPDATE todos SET completada = 1 WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send('Error al actualizar tarea');
    res.redirect('/');
  });
});

// Eliminar tarea
router.post('/delete/:id', (req, res) => {
  const { id } = req.params;
  req.db.query('DELETE FROM todos WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send('Error al eliminar tarea');
    res.redirect('/');
  });
});

module.exports = router;
