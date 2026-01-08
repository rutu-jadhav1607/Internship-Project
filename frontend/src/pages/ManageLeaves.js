// src/pages/ManageLeaves.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

export default function ManageLeaves() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    axios.get('/leaves').then(res => setLeaves(res.data));
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`/leaves/${id}`, { status });
    const res = await axios.get('/leaves');
    setLeaves(res.data);
  };

  return (
    <div>
      <h2>Manage Leaves</h2>
      <ul>
        {leaves.map(l => (
          <li key={l.id}>
            Student ID: {l.student_id}, {l.leave_type} ({l.from_date} to {l.to_date}) - Status: {l.status}
            <button onClick={() => updateStatus(l.id, 'Approved')}>Approve</button>
            <button onClick={() => updateStatus(l.id, 'Rejected')}>Reject</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
