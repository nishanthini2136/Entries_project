import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Login = () => {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();

function handleNameChange(e) {
    setName(e.target.value);
  }

function handleEmailChange(e) {
    setEmail(e.target.value);
  }

function handlePasswordChange(e) {
    setPassword(e.target.value);
  }

function handleSubmit(e) {
    e.preventDefault();
    console.log("Name:", name, "Email:", email, "Password:", password);
    navigate('/dashboard');
  }

  return (
    <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <label>
            Name:
            <input type="text" name="name" value={name} onChange={handleNameChange} />
        </label>
        <br />
        <label>
            Email:
            <input type="email" name="email" value={email} onChange={handleEmailChange} />
        </label>
        <br />
        <label>
            Password:
            <input type="password" name="password" value={password} onChange={handlePasswordChange} />
        </label>
        <br />
        <input type="submit" value="Submit" />
    </form>
  );
};
export default Login;