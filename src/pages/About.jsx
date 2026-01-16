import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Pages.css';

function About() {
  return (
    <div className="page-container">
      <h1>About MyApp</h1>
      <p>
        MyApp is a demonstration of modern React development practices including:
      </p>
      <ul className="features-list">
        <li>React Router for client-side routing</li>
        <li>Functional components with hooks</li>
        <li>Dynamic route parameters</li>
        <li>Responsive design</li>
      </ul>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}

export default About;
