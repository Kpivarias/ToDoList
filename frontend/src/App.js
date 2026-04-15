import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');

  const API = 'http://localhost:3001/tasks';

  const loadTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!text) return;
    await axios.post(API, { text });
    setText('');
    loadTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    loadTasks();
  };

  const toggleTask = async (id) => {
    await axios.put(`${API}/${id}`);
    loadTasks();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>📝 ToDo List</h1>

        <div style={styles.inputGroup}>
          <input
            style={styles.input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Digite uma tarefa..."
          />
          <button style={styles.addButton} onClick={addTask}>
            Adicionar
          </button>
        </div>

        <ul style={styles.list}>
          {tasks.map(task => (
            <li key={task.id} style={styles.item}>
              <span
                onClick={() => toggleTask(task.id)}
                style={{
                  ...styles.text,
                  textDecoration: task.done ? 'line-through' : 'none',
                  opacity: task.done ? 0.5 : 1
                }}
              >
                {task.text}
              </span>

              <button
                style={styles.deleteButton}
                onClick={() => deleteTask(task.id)}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: '100vh',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial'
  },
  card: {
    background: '#fff',
    padding: 20,
    borderRadius: 10,
    width: 350,
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
  },
  title: {
    textAlign: 'center'
  },
  inputGroup: {
    display: 'flex',
    gap: 10,
    marginBottom: 20
  },
  input: {
    flex: 1,
    padding: 8,
    borderRadius: 5,
    border: '1px solid #ccc'
  },
  addButton: {
    background: '#667eea',
    color: '#fff',
    border: 'none',
    padding: '8px 12px',
    borderRadius: 5,
    cursor: 'pointer'
  },
  list: {
    listStyle: 'none',
    padding: 0
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottom: '1px solid #eee'
  },
  text: {
    cursor: 'pointer'
  },
  deleteButton: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer'
  }
};

export default App;