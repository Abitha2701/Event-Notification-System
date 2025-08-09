import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import { BrowserRouter,Route,Router } from 'react-router-dom';
const Header = () => {
  return (
    
      <nav>
        <div className="logo">EventViq</div>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/signup">Sign Up</Link></li>
        </ul>
      </nav>

  
  );
};

export default Header;
