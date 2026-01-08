// src/pages/LeaveHistory.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

export default function LeaveHistory() {
  const [leaves, setLeaves] = useState([]);
  const student = JSON.parse(localStorage.getItem('student'));

  useEffect(() => {
    axios.get(`/leaves/${student.id}`).then(res => setLeaves(res.data));
  }, []);

  return (
    <div>
      <h2>Your Leave History</h2>
      <ul>
        {leaves.map(l => (
          <li key={l.id}>
            {l.leave_type} ({l.from_date} to {l.to_date}) - {l.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
