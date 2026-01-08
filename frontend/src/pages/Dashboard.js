// src/pages/Dashboard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const student = JSON.parse(localStorage.getItem('student'));
  const navigate = useNavigate();

  return (
    <div>
      <h2>Welcome, {student?.name}</h2>
      <button onClick={() => navigate('/apply-leave')}>Apply Leave</button>
      <button onClick={() => navigate('/leave-history')}>Leave History</button>
      <button onClick={() => {
        localStorage.removeItem('student');
        navigate('/');
      }}>Logout</button>
    </div>
  );
}
