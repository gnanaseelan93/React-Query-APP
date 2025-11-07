import React, { useCallback, useState } from "react";
import { useTodos, useAddTodo } from "../../hooks/useTodos";
import TodoList from "./TodoList";

function TodoAddForm() {
  const { data: todos } = useTodos(); //fetch todo data
  const addTodoMutation = useAddTodo();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Todo");

  const handleAdd = useCallback(
    (e) => {
      e.preventDefault();
      if (!title.trim()) return;
      addTodoMutation.mutate(
        { title, description, status },
        {
          onSuccess: () => {
            setTitle("");
            setDescription("");
            setStatus("Todo");
          },
        }
      );
    },
    [title, description, status, addTodoMutation]
  );

  // if (isLoading) return <p className="text-center mt-4">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Create a New Todo</h2>

      <form
        onSubmit={handleAdd}
        className="flex flex-col gap-2 mb-6 p-4 border rounded shadow-sm bg-white"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Todo title"
          className="p-2 border rounded"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="p-2 border rounded"
          rows={3}
          required
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="Todo">Todo</option>
          <option value="Pending">Pending</option>
          <option value="InProgress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="OnHold">On Hold</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Add Todo
        </button>
      </form>

      <TodoList todos={todos} />
    </div>
  );
}

export default TodoAddForm;
