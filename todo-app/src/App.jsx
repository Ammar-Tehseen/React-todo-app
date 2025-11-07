import { useState } from "react";

function App() {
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
    <div style={{
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#ffffffff',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      minHeight: '10vh'
    }}> 
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px',
        fontSize: '2.5em'
      }}>Todo App</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            boxSizing: 'border-box'
          }}
        />
      </div>

      <div style={{
        display: 'flex',
        marginBottom: '20px',
        gap: '10px'
      }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter a todo"
          style={{
            flex: 1,
            padding: '10px',
            fontSize: '16px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            boxSizing: 'border-box'
          }}
        />
        <button onClick={handleAdd} style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: editId ? '#28a745' : '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          transition: 'background-color 0.3s'
        }}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <div>
        {filteredTodos.length === 0 ? (
          <p style={{
            textAlign: 'center',
            color: '#666',
            fontStyle: 'italic'
          }}>No todos found. Add one above!</p>
        ) : (
          filteredTodos.map((todo) => (
            <div key={todo.id} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '15px',
              marginBottom: '10px',
              backgroundColor: 'white',
              borderRadius: '5px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              border: '1px solid #eee'
            }}>
              <span style={{
                flex: 1,
                fontSize: '18px',
                color: '#333'
              }}>
                {todo.text}
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => handleEdit(todo.id)} style={{
                  padding: '8px 12px',
                  fontSize: '14px',
                  backgroundColor: '#ffc107',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s'
                }}>
                  Edit
                </button>
                <button onClick={() => handleDelete(todo.id)} style={{
                  padding: '8px 12px',
                  fontSize: '14px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s'
                }}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
