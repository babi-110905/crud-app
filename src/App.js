import React, { useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);

  const addUser = () => {
    if (name.trim() === '') return;
    if (editingIndex >= 0) {
      const updated = [...users];
      updated[editingIndex] = name;
      setUsers(updated);
      setEditingIndex(-1);
    } else {
      setUsers([...users, name]);
    }
    setName('');
  };

  const editUser = (index) => {
    setName(users[index]);
    setEditingIndex(index);
  };

  const deleteUser = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div className="App">
      <h1>Simple CRUD App</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter user name"
      />
      <button onClick={addUser}>{editingIndex >= 0 ? 'Update' : 'Add'}</button>

      <ul>
        {users.map((u, i) => (
          <li key={i}>
            {u}{' '}
            <button onClick={() => editUser(i)}>Edit</button>{' '}
            <button onClick={() => deleteUser(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
