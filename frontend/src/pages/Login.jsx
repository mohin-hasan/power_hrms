import React, { useState } from 'react';
import axios from 'axios';
export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = async () => {
    const res = await axios.post('http://localhost:4000/api/auth/login', { username, password });
    alert('Token: ' + res.data.token);
  };
  return (
    <div>
      <h2>Login</h2>
      <input placeholder='Username' onChange={e => setUsername(e.target.value)} />
      <input type='password' placeholder='Password' onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}