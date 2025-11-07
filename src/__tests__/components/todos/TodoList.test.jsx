import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import TodoList from "../../../components/todos/TodoList";

// Mock TodoItems so we only test TodoList logic
vi.mock("../../../components/todos/TodoItems", () => ({
  default: ({ todo }) => (
    <div data-testid="todo-item">
      <span>{todo.title}</span>
      <span>{todo.description}</span>
      <span>{todo.status}</span>
    </div>
  ),
}));

describe("TodoList", () => {
  it("shows empty state when no todos exist", () => {
    // Arrange
    const todos = [];

    // Act
    render(<TodoList todos={todos} />);

    // Assert
    expect(
      screen.getByText(/No todos yet\. Add one to get started!/i)
    ).toBeInTheDocument();

    // Check for FontAwesome inbox icon via class
    const icon = document.querySelector(".fa-inbox");
    expect(icon).toBeInTheDocument();
  });

  it("renders list of todos when data exists", () => {
    // Arrange
    const todos = [
      { id: 1, title: "Todo 1", description: "Desc 1", status: "Pending" },
      { id: 2, title: "Todo 2", description: "Desc 2", status: "Completed" },
    ];

    // Act
    render(<TodoList todos={todos} />);

    // Assert
    const items = screen.getAllByTestId("todo-item");
    expect(items).toHaveLength(2);

    expect(items[0]).toHaveTextContent("Todo 1");
    expect(items[0]).toHaveTextContent("Desc 1");
    expect(items[0]).toHaveTextContent("Pending");

    expect(items[1]).toHaveTextContent("Todo 2");
    expect(items[1]).toHaveTextContent("Desc 2");
    expect(items[1]).toHaveTextContent("Completed");
  });

  it("handles undefined todos without crashing", () => {
    // Act
    render(<TodoList />);

    // Assert
    expect(
      screen.getByText(/No todos yet\. Add one to get started!/i)
    ).toBeInTheDocument();
  });
});
