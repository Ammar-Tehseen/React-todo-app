import { useState } from "react";

function CLass06() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState(""); 

  function handleAdd() {
    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, text: newTodo } : todo
        )
      );
      setEditId(null);
      setNewTodo("");
    } else {
      if (newTodo.trim()) {
        setTodos([...todos, { id: Date.now(), text: newTodo.trim() }]);
        setNewTodo("");
      }
    }
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function handleEdit(id) {
    const todo = todos.find((todo) => todo.id === id);
    if (todo) {
      setNewTodo(todo.text);
      setEditId(id);
    }
  }

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Todo App</h1>

      <div>
        <input
          type="text"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginBottom: "10px" }}
        />
      </div>

      <div>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter a todo"
        />
        <button onClick={handleAdd}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <div>
        {filteredTodos.map((todo) => (
          <div key={todo.id} style={{ margin: "10px 0" }}>
            <h3 style={{ display: "inline", marginRight: "10px" }}>
              {todo.text}
            </h3>
            <button onClick={() => handleEdit(todo.id)}>edit</button>
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CLass06; 