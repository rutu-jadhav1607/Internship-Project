// src/pages/ManageStudents.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get('/students');
    setStudents(res.data);
  };

  const handleAdd = async () => {
    await axios.post('/students', form);
    setForm({ name: '', email: '', password: '' });
    fetchStudents();
  };

  const handleDelete = async (id) => {
    await axios.delete(`/students/${id}`);
    fetchStudents();
  };

  return (
    <div>
      <h2>Manage Students</h2>
      <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
      <button onClick={handleAdd}>Add Student</button>

      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} ({s.email})
            <button onClick={() => handleDelete(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
