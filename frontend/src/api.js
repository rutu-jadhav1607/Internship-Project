import axios from 'axios';

export default axios.create({
  baseURL: 'http://localhost:5000', // must match your backend port
  headers: {
    'Content-Type': 'application/json',
  },
});

