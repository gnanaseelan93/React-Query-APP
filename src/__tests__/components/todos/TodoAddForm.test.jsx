import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoAddForm from "../../../components/todos/TodoAddForm";

// ------------------------------
// Mock mutation hook
// ------------------------------
const mockMutate = vi.fn();

vi.mock("../../../hooks/useTodos", () => ({
  useTodos: () => ({ data: [] }), // return empty todos
  useAddTodo: () => ({
    mutate: mockMutate,
    isLoading: false,
  }),
}));

beforeEach(() => {
  mockMutate.mockReset();
});

describe("TodoAddForm Component", () => {

  it("renders all form fields and submit button", () => {
    // Arrange
    render(<TodoAddForm />);

    // Act
    const titleInput = screen.getByPlaceholderText(/Todo title/i);
    const descriptionInput = screen.getByPlaceholderText(/Description/i);
    const statusDropdown = screen.getByRole("combobox");
    const submitButton = screen.getByRole("button", { name: /Add Todo/i });

    // Assert
    expect(titleInput).toBeInTheDocument();
    expect(descriptionInput).toBeInTheDocument();
    expect(statusDropdown).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
  });

  it("calls mutate when form is submitted with default status", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoAddForm />);
    const titleInput = screen.getByPlaceholderText(/Todo title/i);
    const descriptionInput = screen.getByPlaceholderText(/Description/i);
    const submitButton = screen.getByRole("button", { name: /Add Todo/i });

    // Act
    await user.type(titleInput, "Test Todo");
    await user.type(descriptionInput, "Test Description");
    await user.click(submitButton);

    // Assert
    expect(mockMutate).toHaveBeenCalledTimes(1);
    expect(mockMutate).toHaveBeenCalledWith(
      { title: "Test Todo", description: "Test Description", status: "Todo" },
      expect.any(Object) // onSuccess callback object
    );
  });

  it("does not call mutate if title is empty", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoAddForm />);
    const descriptionInput = screen.getByPlaceholderText(/Description/i);
    const submitButton = screen.getByRole("button", { name: /Add Todo/i });

    // Act
    await user.type(descriptionInput, "Test Description");
    await user.click(submitButton);

    // Assert
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it("calls mutate with the correct selected status", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoAddForm />);
    const titleInput = screen.getByPlaceholderText(/Todo title/i);
    const descriptionInput = screen.getByPlaceholderText(/Description/i);
    const statusDropdown = screen.getByRole("combobox");
    const submitButton = screen.getByRole("button", { name: /Add Todo/i });

    // Act
    await user.type(titleInput, "Task 1");
    await user.type(descriptionInput, "Desc 1");
    await user.selectOptions(statusDropdown, "InProgress");
    await user.click(submitButton);

    // Assert
    expect(mockMutate).toHaveBeenCalledTimes(1);
    expect(mockMutate).toHaveBeenCalledWith(
      { title: "Task 1", description: "Desc 1", status: "InProgress" },
      expect.any(Object)
    );
  });

  it("resets form fields after successful submission", async () => {
    // Arrange
    const user = userEvent.setup();

    // Mock mutate to immediately call onSuccess
    mockMutate.mockImplementation((_, { onSuccess }) => onSuccess && onSuccess());

    render(<TodoAddForm />);
    const titleInput = screen.getByPlaceholderText(/Todo title/i);
    const descriptionInput = screen.getByPlaceholderText(/Description/i);
    const statusDropdown = screen.getByRole("combobox");
    const submitButton = screen.getByRole("button", { name: /Add Todo/i });

    // Act
    await user.type(titleInput, "Task 2");
    await user.type(descriptionInput, "Desc 2");
    await user.selectOptions(statusDropdown, "Completed");
    await user.click(submitButton);

    // Assert
    expect(titleInput.value).toBe("");
    expect(descriptionInput.value).toBe("");
    expect(statusDropdown.value).toBe("Todo"); // reset to default
  });
});
