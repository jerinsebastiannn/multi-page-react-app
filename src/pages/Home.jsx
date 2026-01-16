import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Pages.css';

function Home() {
  return (
    <div className="page-container">
      <h1>Welcome to MyApp</h1>
      <p className="intro-text">
        This is a multi-page React application demonstrating React Router and navigation.
      </p>
      <div className="button-group">
        <Link to="/about" className="btn btn-primary">
          Learn About Us
        </Link>
        <Link to="/users" className="btn btn-secondary">
          View Users
        </Link>
      </div>
    </div>
  );
}

export default Home;
