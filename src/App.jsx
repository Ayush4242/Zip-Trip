import { Routes, Route, Navigate } from "react-router-dom";

import TodosPage from "./pages/TodosPage";
import TodoDetailPage from "./pages/TodoDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/todos" />} />
      <Route path="/todos" element={<TodosPage />} />
      <Route path="/todo" element={<TodoDetailPage />} />
    </Routes>
  );
}

export default App;