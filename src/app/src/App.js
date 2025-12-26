import './App.css';
import { useState, useEffect } from 'react';
import logo from './logo.svg';

const API_URL = 'http://localhost:8000/todos/';

export function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.success) {
        setTodos(data.data);
      } else {
        setError(data.error || 'Failed to fetch todos');
      }
    } catch (err) {
      setError('Network error: Unable to connect to the server');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      setError('Please enter a todo description');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description: inputValue.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        setInputValue('');
        await fetchTodos();
      } else {
        setError(data.error || 'Failed to create todo');
      }
    } catch (err) {
      setError('Network error: Unable to connect to the server');
      console.error('Error creating todo:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (error) {
      setError(null);
    }
  };

  return (
    <div className="App">
      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '10px',
          margin: '10px 0',
          borderRadius: '4px',
          border: '1px solid #f5c6cb'
        }}>
          {error}
        </div>
      )}

      <div>
        <h1>List of TODOs</h1>
        {loading && todos.length === 0 ? (
          <p>Loading todos...</p>
        ) : todos.length === 0 ? (
          <p style={{ color: '#666' }}>No todos yet. Create one below!</p>
        ) : (
          <ul style={{ textAlign: 'left', listStylePosition: 'inside' }}>
            {todos.map((todo) => (
              <li key={todo._id} style={{ marginBottom: '8px' }}>
                <strong>{todo.description}</strong>
                <span style={{ marginLeft: '10px', fontSize: '0.9em', color: '#666' }}>
                  {todo.completed ? '✓' : '○'} Created: {new Date(todo.created_at).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: '30px' }}>
        <h1>Create a ToDo</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="todo">ToDo: </label>
            <input
              type="text"
              id="todo"
              value={inputValue}
              onChange={handleInputChange}
              disabled={loading}
              style={{
                padding: '8px',
                fontSize: '16px',
                marginRight: '10px',
                minWidth: '300px'
              }}
              placeholder="Enter your todo..."
            />
          </div>
          <div style={{ marginTop: '10px' }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '10px 20px',
                fontSize: '16px',
                backgroundColor: loading ? '#ccc' : '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Processing...' : 'Add ToDo!'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
