import React from "react";
import Todos from "../models/todos";
import useLocalStorage from "../hooks/useLocalStorage";

type todoContextObj = {
    items: Todos[];
    addTodo: (text: string) => void;
    removeTodo: (id: string) => void
}

export const TodosContext = React.createContext<todoContextObj>({
 items: [],
 addTodo: () => {},
 removeTodo: (id: string) => {}
});

// React.FC doesn't include children in React 18 — use this instead
type Props = { children: React.ReactNode };

const TodoContextprovider: React.FC<Props> = ({children}) => {
 const [todos, setTodos] = useLocalStorage< Todos[] >("todos",[])

  const addTodoHandler = (text: string) => {
    const NewTodo = new Todos(text);
    setTodos((prevValue) => {
      return prevValue.concat(NewTodo);
    });
  }

  const removeTodoHandler = (toDoId: string) => {
    setTodos((prevValue)=>{
      return prevValue.filter((todo) => todo.id !== toDoId);
    });
  }

  const contextValue: todoContextObj = {
    items: todos,
    addTodo: addTodoHandler,
    removeTodo: removeTodoHandler
  }

    return <TodosContext.Provider value={contextValue}>
        {children}
    </TodosContext.Provider>
} 

export default TodoContextprovider;