// import { createContext, useReducer, useEffect } from "react";
// import {
//   addTodoService,
//   deleteTodoService,
//   getTodosService,
//   updateTodoService,
// } from "../services/todoApi";

//  const TodoContext = createContext();

// const initialState = {
//   todos: [],
//   loading: false,
//   message: null,
//   error: null,
// };

// // Reducer
// function reducer(state, action) {
//   switch (action.type) {
//     case "LOADING":
//       return { ...state, loading: true, message: null, error: null };

//     case "SET_TODOS":
//       return { ...state, todos: action.payload, loading: false };

//     case "SUCCESS":
//       return { ...state, loading: false, message: action.payload, error: null };

//     case "ERROR":
//       return { ...state, loading: false, error: action.payload, message: null };

//     default:
//       return state;
//   }
// }

//  function TodoContextProvider({ children }) {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   // ✅ Load todos initially
//   useEffect(() => {
//     loadTodos();
//   }, []);

//   // ✅ Fetch todos from API
//   async function loadTodos() {
//     dispatch({ type: "LOADING" });
//     try {
//       const todos = await getTodosService();
//       dispatch({ type: "SET_TODOS", payload: todos });
//     } catch (err) {
//       dispatch({ type: "ERROR", payload: "Failed to load todos" });
//     }
//   }

//   // ✅ Add Todo
//   async function addTodo(newTodo) {
//     dispatch({ type: "LOADING" });

//     try {
//       const created = await addTodoService(newTodo);
//       dispatch({ type: "SUCCESS", payload: "✅ Todo added successfully!" });
//       loadTodos(); // ✅ Always reload fresh list
//     } catch (err) {
//       dispatch({ type: "ERROR", payload: "Failed to add todo" });
//     }
//   }

//   // ✅ Update Todo
//   async function updateTodo(todo) {
//     dispatch({ type: "LOADING" });

//     try {
//       await updateTodoService(todo);
//       dispatch({ type: "SUCCESS", payload: "✅ Todo updated!" });
//       loadTodos();
//     } catch (err) {
//       dispatch({ type: "ERROR", payload: "Failed to update todo" });
//     }
//   }

//   // ✅ Delete Todo
//   async function deleteTodo(id) {
//     dispatch({ type: "LOADING" });

//     try {
//       await deleteTodoService(id);
//       dispatch({ type: "SUCCESS", payload: "🗑️ Todo deleted!" });
//       loadTodos();
//     } catch (err) {
//       dispatch({ type: "ERROR", payload: "Failed to delete todo" });
//     }
//   }

//   return (
//     <TodoContext.Provider
//       value={{
//         ...state,
//         loadTodos,
//         addTodo,
//         updateTodo,
//         deleteTodo,
//       }}
//     >
//       {children}
//     </TodoContext.Provider>
//   );
// }

// export {TodoContextProvider,TodoContext,}