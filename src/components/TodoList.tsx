import React from "react";
import classes from "./TodoList.module.css"

const ToDoList: React.FC<{ item: { id: string, text: string}; onRemoveTodo: () => void}> = (props) => {

    return(
        <li className={classes.item} onClick={props.onRemoveTodo}>{props.item.text}</li>
    )
}

export default ToDoList