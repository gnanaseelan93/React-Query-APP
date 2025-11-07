const API_URL = import.meta.env.VITE_API_URL;

// Get all todos
export async function getTodosService() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
}

// Add Todo
export async function addTodoService(todo) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });
  if (!res.ok) throw new Error("Failed to add todo");
  return res.json();
}

// Update Todo
export async function updateTodoService(todo) {
  const res = await fetch(`${API_URL}/${todo.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });
  if (!res.ok) throw new Error("Failed to update todo");

  // Backend may return 204 No Content, so only parse if content exists
  if (res.status !== 204) return res.json();
  return todo; // return the updated todo if backend returns nothing
}

// Delete Todo
export async function deleteTodoService(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete todo");

  // Some APIs return 204 No Content, so just return the id
  return id;
}
