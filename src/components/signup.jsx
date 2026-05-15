import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleNameChange = (e) => {
        setName(e.target.value);
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Signup:', { name, email, password });
        navigate('/login');
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Signup</h2>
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

export default Signup;