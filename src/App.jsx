import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  function onChangeInput(event) {
    setTodo(event.target.value);
  }

  function onClickButton() {
    // concat() 배열 복사
    const copyTodos = todos.concat();
    copyTodos.push(todo);

    setTodos(copyTodos);
    setTodo("");
  }

  function onClickDelete(index) {
    const copyTodos = todos.concat();
    copyTodos.splice(index, 1);
    setTodos(copyTodos);
  }

  return (
    <div>
      <h2>할 일 리스트</h2>
      <div>
        <input type="text" value={todo} onChange={onChangeInput} />
        <button onClick={onClickButton}>할 일 등록</button>

        <ul>
          {todos.map(function (todo, index) {
            return (
              <li key={index}>
                {todo}{" "}
                <button onClick={() => onClickDelete(index)}>삭제</button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default App;
