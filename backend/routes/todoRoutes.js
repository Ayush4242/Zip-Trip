const express = require("express");
const fs = require("fs");

const router = express.Router();

const FILE_PATH = "./data/todos.json";

// Read Todos
const getTodos = () => {
    try {
        const data = fs.readFileSync(FILE_PATH, "utf8");

        if (!data.trim()) {
            return [];
        }

        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Save Todos
const saveTodos = (todos) => {
    fs.writeFileSync(FILE_PATH, JSON.stringify(todos, null, 2));
};

// GET ALL TODOS
router.get("/", (req, res) => {
    const todos = getTodos();
    res.json(todos);
});

// GET SINGLE TODO
router.get("/:id", (req, res) => {
    const todos = getTodos();

    const todo = todos.find(
        (t) => t.id === Number(req.params.id)
    );

    if (!todo) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    res.json(todo);
});

// CREATE TODO
router.post("/", (req, res) => {
    const todos = getTodos();

    const newTodo = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    todos.push(newTodo);

    saveTodos(todos);

    res.status(201).json(newTodo);
});

// UPDATE TODO
router.put("/:id", (req, res) => {
    const todos = getTodos();

    const index = todos.findIndex(
        (t) => t.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    todos[index] = {
        ...todos[index],
        title: req.body.title,
        description: req.body.description,
        updatedAt: new Date()
    };

    saveTodos(todos);

    res.json(todos[index]);
});

// TOGGLE COMPLETED
router.patch("/:id", (req, res) => {
    const todos = getTodos();

    const index = todos.findIndex(
        (t) => t.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    todos[index].completed =
        !todos[index].completed;

    todos[index].updatedAt = new Date();

    saveTodos(todos);

    res.json(todos[index]);
});

// DELETE TODO
router.delete("/:id", (req, res) => {
    const todos = getTodos();

    const filteredTodos = todos.filter(
        (t) => t.id !== Number(req.params.id)
    );

    saveTodos(filteredTodos);

    res.json({
        message: "Todo deleted successfully"
    });
});

module.exports = router;