# ZipTrip Task Board (Todo Application)

A premium, fully featured full‑stack Todo application built with React, Vite, Tailwind CSS v4, Express, and Node.js. 

---

## Features

### Frontend (Multi-Page UI)
- **Dashboard Overview**: View all tasks in a modern, responsive layout.
- **Search & Filters**: Instantly search through tasks by title or description, and filter by status (*All*, *Pending*, *Completed*).
- **Task Management**:
  - **Create Task**: Add new tasks with title and optional details instantly.
  - **Toggle Status**: Interactive checkbox style buttons to mark tasks as completed or pending.
  - **Delete Task**: Quick inline delete option with an instant UI update.
- **Detail View page (`/todo?id=...`)**: A dedicated page for single todo items displaying the full title, detailed description, status badge, creation date, and last update date, plus action controls (toggle status, delete).

### Backend (REST API)
- **Express.js Server**: Implements complete CRUD (Create, Read, Update, Delete) APIs for todos.
- **File System Persistence**: Stores and retrieves todos from a local JSON database file (`backend/todos.json`).
- **CORS Enabled**: Configured to work smoothly with the frontend port.

---

## Technology Stack

- **Frontend**: React 19, Vite, React Router, Axios, Tailwind CSS v4.
- **Backend**: Node.js, Express.js, Cors.
- **Development Tooling**: Concurrently (to launch both servers simultaneously).

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation
Clone the repository and install all dependencies:
```bash
npm install
```

### Running the Application
Start both the React dev server and the Express API server concurrently:
```bash
npm run dev:all
```

Once started:
- The **Frontend** will be running at: `http://localhost:5173/` (or the next available port, e.g. `http://localhost:5174/`)
- The **Backend API** will be running at: `http://localhost:6000/`

---

## API Endpoints Documentation

All routes are prefixed with `/api/todos`.

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/todos` | Retrieves all todos | *None* |
| **GET** | `/api/todos/:id` | Retrieves a single todo by ID | *None* |
| **POST** | `/api/todos` | Creates a new todo | `{"title": "Task Title", "description": "Details"}` |
| **PUT** | `/api/todos/:id` | Updates a todo item completely | `{"title": "New Title", "completed": true}` |
| **PATCH** | `/api/todos/:id` | Toggles the completion status of a todo | *None* |
| **DELETE** | `/api/todos/:id` | Deletes a todo item | *None* |

---

## Project Structure
```
├── backend/
│   ├── server.js          # Express app containing CRUD endpoints & logic
│   └── todos.json         # Local persistent JSON database file
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/
│   │   ├── TodosPage.jsx        # Dashboard list view & management
│   │   └── TodoDetailPage.jsx   # Dedicated detail view
│   ├── services/
│   │   └── todoApi.js     # Axios client configuration & API calls
│   ├── App.jsx            # React Router page routing setup
│   ├── main.jsx           # React app mount
│   └── index.css          # Main styling & Tailwind configuration
├── package.json           # Scripts & package dependencies
└── README.md              # Project documentation (this file)
```
