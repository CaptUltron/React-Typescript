import React, {useState} from "react";
import Todos from "../models/todos";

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


const TodoContextprovider: React.FC = (props) => {
 const [todos, setTodos] = useState< Todos[] >([])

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
        {props.children}
    </TodosContext.Provider>
} 

export default TodoContextprovider;