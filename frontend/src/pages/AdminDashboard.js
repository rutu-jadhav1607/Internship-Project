// src/pages/AdminDashboard.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <button onClick={() => navigate('/admin/students')}>Manage Students</button>
      <button onClick={() => navigate('/admin/leaves')}>Manage Leaves</button>
      <button onClick={() => {
        localStorage.removeItem('admin');
        navigate('/admin');
      }}>Logout</button>
    </div>
  );
}
