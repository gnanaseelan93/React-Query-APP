import { Toaster } from "react-hot-toast";
import TodoAddForm from "../components/todos/TodoAddForm";

function TodoPage() {
  return (
    <>
      <Toaster position="top-right" />
      <TodoAddForm />
    </>
  );
}

export default TodoPage;
