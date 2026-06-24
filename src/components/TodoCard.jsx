import { Link } from "react-router-dom";

function TodoCard({ todo }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-2xl font-bold">
        {todo.title}
      </h2>

      <p className="mt-2">
        {todo.description}
      </p>

      <p className="mt-2">
        Status:
        <span
          className={
            todo.completed
              ? "text-green-600 font-bold"
              : "text-red-600 font-bold"
          }
        >
          {todo.completed
            ? " Completed"
            : " Pending"}
        </span>
      </p>

      <Link
        to={`/todo?id=${todo.id}`}
        className="inline-block mt-3 text-blue-600"
      >
        View Details
      </Link>
    </div>
  );
}

export default TodoCard;