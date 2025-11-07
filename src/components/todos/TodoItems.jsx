import React, { useCallback, useState } from "react";
import { useUpdateTodo, useDeleteTodo } from "../../hooks/useTodos";
import StatusBadge from "../commons/StatusBadge";
import toast from "react-hot-toast";

function TodoItem({ todo }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || "");
  const [editStatus, setEditStatus] = useState(todo.status);

  const updateTodoMutation = useUpdateTodo();
  const deleteTodoMutation = useDeleteTodo();

  // useCallback prevents function recreation on every render
  const handleSave = useCallback(() => {
    if (!editTitle.trim()) {
      toast.error("Title is required ❌");
      return;
    }
    updateTodoMutation.mutate({
      id: todo.id,
      title: editTitle,
      description: editDescription,
      status: editStatus,
    });
    setIsEditing(false);
  }, [editTitle, editDescription, editStatus, todo.id, updateTodoMutation]);

  const handleDelete = useCallback(
    () => deleteTodoMutation.mutate(todo.id),
    [todo.id, deleteTodoMutation]
  );
  const startEditing = useCallback(() => setIsEditing(true), []);
  const cancelEditing = useCallback(() => setIsEditing(false), []);

  return (
    <div className="flex items-start space-x-3 p-5 bg-white rounded-xl shadow-md mb-4">
      {isEditing ? (
        <div className="flex flex-col w-full space-y-2">
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="p-2 border rounded"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="p-2 border rounded"
            rows={2}
          />
          <select
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="Todo">Todo</option>
            <option value="Pending">Pending</option>
            <option value="InProgress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="OnHold">On Hold</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <div className="flex space-x-2 justify-end">
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-4 py-1 rounded"
            >
              Save
            </button>
            <button
              onClick={cancelEditing}
              className="bg-gray-200 px-4 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between w-full mt-0.5">
          <div>
            <h3
              className={`text-lg font-semibold ${
                todo.status === "Completed" ? "line-through text-gray-400" : ""
              }`}
            >
              {todo.title}
            </h3>
            {todo.description && (
              <p className="text-gray-600">{todo.description}</p>
            )}
            <StatusBadge status={todo.status} />
          </div>
          <div className="flex space-x-2">
            <button onClick={startEditing}>✏️</button>
            <button onClick={handleDelete}>🗑️</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoItem;
