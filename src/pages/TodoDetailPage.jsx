import { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { getTodo, toggleTodo, deleteTodo } from "../services/todoApi";

function TodoDetailPage() {
  const [searchParams] = useSearchParams();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const id = searchParams.get("id");

  useEffect(() => {
    if (id) {
      fetchTodo();
    }
  }, [id]);

  const fetchTodo = async () => {
    try {
      setLoading(true);
      const response = await getTodo(id);
      setTodo(response.data);
    } catch (error) {
      console.error("Error fetching todo detail:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async () => {
    try {
      const res = await toggleTodo(id);
      setTodo(res.data);
    } catch (err) {
      console.error("Error toggling status:", err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTodo(id);
      navigate("/todos");
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  if (!id) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 text-center max-w-sm">
          <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">No Todo ID Provided</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-4">Please select a task from the board.</p>
          <Link to="/todos" className="inline-block py-2.5 px-5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-all">
            Go to Task Board
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Loading task details...</p>
        </div>
      </div>
    );
  }

  if (!todo) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 text-center max-w-sm">
          <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Task Not Found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-4">The task you are looking for does not exist or has been deleted.</p>
          <Link to="/todos" className="inline-block py-2.5 px-5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-all">
            Go to Task Board
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 text-left">
      <div className="max-w-2xl mx-auto">
        <Link to="/todos" className="inline-flex items-center text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors mb-6">
          <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Task Board
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700/60 relative overflow-hidden">
          {/* Header Status Bar */}
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100 dark:border-gray-700/50">
            <span className={`inline-flex items-center px-3.5 py-1 rounded-full text-sm font-bold ${
              todo.completed
                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
            }`}>
              <span className={`w-2 h-2 rounded-full mr-2 ${todo.completed ? "bg-green-500" : "bg-amber-500"}`}></span>
              {todo.completed ? "Completed" : "Pending"}
            </span>
            <span className="text-xs text-gray-400 font-mono">ID: {todo.id}</span>
          </div>

          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
            {todo.title}
          </h1>

          <div className="prose dark:prose-invert max-w-none mb-8">
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">
              {todo.description || "No description provided for this task."}
            </p>
          </div>

          {/* Timestamps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-2xl mb-8 border border-gray-100 dark:border-gray-800/30 text-sm text-gray-500 dark:text-gray-400">
            <div>
              <span className="block text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-0.5">Created</span>
              {new Date(todo.createdAt).toLocaleString()}
            </div>
            <div>
              <span className="block text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-0.5">Last Updated</span>
              {new Date(todo.updatedAt).toLocaleString()}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100 dark:border-gray-700/50">
            <button
              onClick={handleToggle}
              className={`py-3 px-6 rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all inline-flex items-center gap-2 ${
                todo.completed
                  ? "bg-amber-500 hover:bg-amber-600 text-white"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {todo.completed ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                )}
              </svg>
              Mark as {todo.completed ? "Pending" : "Completed"}
            </button>

            <button
              onClick={handleDelete}
              className="py-3 px-6 rounded-xl bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/40 font-bold transition-all inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoDetailPage;