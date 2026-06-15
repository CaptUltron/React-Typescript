import React, { useContext } from 'react';
import ToDoList from './TodoList';
import classes from "./Todos.module.css"
import { TodosContext } from "../store/todos-context"

const Todo: React.FC = () => {

    const todosCtx = useContext(TodosContext);

    return (
    <ul className={classes.todos}>
        {todosCtx.items.map((item) => (
            <ToDoList key={item.id} item={item} onRemoveTodo={todosCtx.removeTodo.bind(null, item.id)}/>
        ))}
    </ul>
    );
}

export default Todo;