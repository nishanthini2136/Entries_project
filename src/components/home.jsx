import react from 'react';
import Signup from './signup';
import Login from './login';
import './home.css';
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom';
const Home = () => {
  return (
    <div className="home-container">
        <nav>
            <ul>
                <li>
                    <Link to="/signup">Signup</Link>
                </li>
                <li>
                    <Link to="/login">Login</Link>
                </li>
            </ul>
        </nav>
        <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
        </Routes>
      <h2>Home</h2>
      <p>Welcome to the Home page!</p>
      </div>
  );
};


export default Home;