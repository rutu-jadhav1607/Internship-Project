// src/pages/ApplyLeave.js
import React, { useState } from 'react';
import axios from '../api';

export default function ApplyLeave() {
  const [leaveType, setLeaveType] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');
  const student = JSON.parse(localStorage.getItem('student'));

  const handleSubmit = async () => {
    await axios.post('/leaves', {
      student_id: student.id,
      leave_type: leaveType,
      from_date: fromDate,
      to_date: toDate,
      reason
    });
    alert('Leave Applied!');
  };

  return (
    <div>
      <h2>Apply for Leave</h2>
      <input placeholder="Leave Type" onChange={e => setLeaveType(e.target.value)} />
      <input type="date" onChange={e => setFromDate(e.target.value)} />
      <input type="date" onChange={e => setToDate(e.target.value)} />
      <textarea placeholder="Reason" onChange={e => setReason(e.target.value)} />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
