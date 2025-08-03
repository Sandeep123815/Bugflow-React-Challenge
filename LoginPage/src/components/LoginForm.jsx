import React from 'react';
import './LoginForm.css';

const LoginForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Logged in!');
  };

  return (
    <div className="login-container">
      <h2>Login to Bugflows</h2>
      <form id="loginForm" onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;
