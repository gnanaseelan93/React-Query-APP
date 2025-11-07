import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import * as useTodos from "../../../hooks/useTodos";
import TodoItem from "../../../components/todos/TodoItems";
import toast from "react-hot-toast";

// Mock react-hot-toast
vi.mock("react-hot-toast", () => {
  const errorMock = vi.fn();
  return {
    default: { error: errorMock },
    error: errorMock,
  };
});

// Mock hooks
vi.mock("../../../hooks/useTodos", () => ({
  useUpdateTodo: vi.fn(() => ({ mutate: vi.fn() })),
  useDeleteTodo: vi.fn(() => ({ mutate: vi.fn() })),
}));

const mockTodo = {
  id: 1,
  title: "Test Todo",
  description: "Test Description",
  status: "Todo",
};

const renderWithClient = (ui) => {
  const client = new QueryClient();
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

describe("TodoItem Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders todo item correctly", () => {
    // Arrange
    renderWithClient(<TodoItem todo={mockTodo} />);

    // Assert
    expect(screen.getByText("Test Todo")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
    expect(screen.getByText("✏️")).toBeInTheDocument();
    expect(screen.getByText("🗑️")).toBeInTheDocument();
  });

  it("enters edit mode when edit button is clicked", () => {
    // Arrange
    renderWithClient(<TodoItem todo={mockTodo} />);

    // Act
    fireEvent.click(screen.getByText("✏️"));

    // Assert
    expect(screen.getByDisplayValue("Test Todo")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Description")).toBeInTheDocument();
    expect(screen.getByText("Save")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("calls updateTodoMutation on save", () => {
    // Arrange
    const mutateMock = vi.fn();
    vi.spyOn(useTodos, "useUpdateTodo").mockReturnValue({ mutate: mutateMock });
    renderWithClient(<TodoItem todo={mockTodo} />);
    fireEvent.click(screen.getByText("✏️"));

    // Act
    fireEvent.click(screen.getByText("Save"));

    // Assert
    expect(mutateMock).toHaveBeenCalledWith({
      id: 1,
      title: "Test Todo",
      description: "Test Description",
      status: "Todo",
    });
  });

  it("shows error toast if title is empty on save", () => {
    // Arrange
    renderWithClient(<TodoItem todo={mockTodo} />);
    fireEvent.click(screen.getByText("✏️"));

    // Act
    fireEvent.change(screen.getByDisplayValue("Test Todo"), { target: { value: " " } });
    fireEvent.click(screen.getByText("Save"));

    // Assert
    expect(toast.error).toHaveBeenCalledWith("Title is required ❌");
  });

  it("calls deleteTodoMutation on delete", () => {
    // Arrange
    const mutateMock = vi.fn();
    vi.spyOn(useTodos, "useDeleteTodo").mockReturnValue({ mutate: mutateMock });
    renderWithClient(<TodoItem todo={mockTodo} />);

    // Act
    fireEvent.click(screen.getByText("🗑️"));

    // Assert
    expect(mutateMock).toHaveBeenCalledWith(1);
  });

  it("exits edit mode when Cancel is clicked", () => {
    // Arrange
    renderWithClient(<TodoItem todo={mockTodo} />);
    fireEvent.click(screen.getByText("✏️"));

    // Act
    fireEvent.click(screen.getByText("Cancel"));

    // Assert
    expect(screen.getByText("✏️")).toBeInTheDocument(); // back to view mode
  });

  it("updates status when dropdown is changed", () => {
    // Arrange
    renderWithClient(<TodoItem todo={mockTodo} />);
    fireEvent.click(screen.getByText("✏️"));

    // Act
    fireEvent.change(screen.getByDisplayValue("Todo"), { target: { value: "Completed" } });

    // Assert
    expect(screen.getByDisplayValue("Completed")).toBeInTheDocument();
  });

  it("renders without description if not provided", () => {
    // Arrange
    renderWithClient(<TodoItem todo={{ ...mockTodo, description: "" }} />);

    // Assert
    expect(screen.queryByText("Test Description")).not.toBeInTheDocument();
  });
});
