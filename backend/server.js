const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];
let id = 1;

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const task = {
    id: id++,
    text: req.body.text,
    done: false
  };

  tasks.push(task);
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.sendStatus(204);
});

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (task) {
    task.done = !task.done;
    res.json(task);
  } else {
    res.sendStatus(404);
  }
});

app.listen(3001, () => {
  console.log('Servidor rodando em http://localhost:3001');
});