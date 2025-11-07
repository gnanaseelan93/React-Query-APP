import React, { memo } from "react";

import TodoItems from "./TodoItems";

const TodoList = memo(function TodoList({ todos }) {
  if (!todos || todos.length === 0)
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <i className="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
        <p className="text-gray-600 text-lg">
          No todos yet. Add one to get started!
        </p>
      </div>
    );

  return (
    <div className="flex flex-col gap-4">
      {todos.map((todo) => (
        <TodoItems key={todo.id} todo={todo} />
      ))}
    </div>
  );
});

export default TodoList;