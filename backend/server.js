import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 6000;

app.use(cors());
app.use(express.json());

const dataFile = path.resolve('backend', 'todos.json');

// Ensure the data file exists
if (!existsSync(dataFile)) {
  writeFileSync(dataFile, JSON.stringify([]), 'utf-8');
}

function readTodos() {
  const content = readFileSync(dataFile, 'utf-8');
  try {
    return JSON.parse(content);
  } catch (e) {
    console.error('Failed to parse todos.json', e);
    return [];
  }
}

function writeTodos(todos) {
  writeFileSync(dataFile, JSON.stringify(todos, null, 2), 'utf-8');
}

// GET all todos
app.get('/api/todos', (req, res) => {
  res.json(readTodos());
});

// GET single todo
app.get('/api/todos/:id', (req, res) => {
  const todos = readTodos();
  const todo = todos.find(t => String(t.id) === req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// CREATE todo
app.post('/api/todos', (req, res) => {
  const todos = readTodos();
  const newTodo = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completed: false,
    ...req.body,
  };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// UPDATE todo (replace)
app.put('/api/todos/:id', (req, res) => {
  const todos = readTodos();
  const index = todos.findIndex(t => String(t.id) === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Todo not found' });
  const updated = {
    ...todos[index],
    ...req.body,
    updatedAt: new Date().toISOString(),
  };
  todos[index] = updated;
  writeTodos(todos);
  res.json(updated);
});

// PATCH toggle completed
app.patch('/api/todos/:id', (req, res) => {
  const todos = readTodos();
  const todo = todos.find(t => String(t.id) === req.params.id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  todo.completed = !todo.completed;
  todo.updatedAt = new Date().toISOString();
  writeTodos(todos);
  res.json(todo);
});

// DELETE todo
app.delete('/api/todos/:id', (req, res) => {
  let todos = readTodos();
  const beforeLength = todos.length;
  todos = todos.filter(t => String(t.id) !== req.params.id);
  if (todos.length === beforeLength) return res.status(404).json({ message: 'Todo not found' });
  writeTodos(todos);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Todo backend listening at http://localhost:${PORT}`);
});