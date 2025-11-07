import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {getTodosService,addTodoService,updateTodoService,deleteTodoService,} from "../services/todoApi";

// Fetch all todos
export function useTodos() {
  return useQuery({
    queryKey: ["todos"],
    queryFn: getTodosService,
  });
}

// Add Todo
export function useAddTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addTodoService,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      toast.success("Todo added ✅");
    },
    onError: () => toast.error("Failed to add todo ❌"),
  });
}

// Update Todo
export function useUpdateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTodoService,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      toast.success("Todo updated ✏️");
    },
    onError: () => toast.error("Failed to update todo ❌"),
  });
}

// Delete Todo
export function useDeleteTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTodoService,
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
      toast.success("Todo deleted 🗑️");
    },
    onError: () => toast.error("Failed to delete todo ❌"),
  });
}
