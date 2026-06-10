import NewTodo from './components/NewTodo';
import Todo from './components/Todo';
import TodoContextprovider from "./store/todos-context"

function App() {
 
  return (
    <TodoContextprovider>
      <NewTodo />
      <Todo />
    </TodoContextprovider>
  );
}

export default App;
