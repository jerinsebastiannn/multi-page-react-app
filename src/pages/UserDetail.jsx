import React from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/Pages.css';

function UserDetail() {
  const { id } = useParams();

  const users = [
    { id: 1, name: 'Jerin Sebastian', email: 'jerin@example.com', phone: '555-1234', role: 'Developer' },
    { id: 2, name: 'raphina', email: 'raphaa@example.com' , phone: '555-5678', role: 'Designer' },
    { id: 3, name: 'Edward Elric', email: 'edw@example.com' , phone: '555-9012', role: 'Manager' },
    { id: 4, name: 'Bojan Krkić', email: 'bojah@example.com' , phone: '555-3456', role: 'Developer' },
  ];

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="page-container">
        <h1>User Not Found</h1>
        <Link to="/users" className="btn btn-primary">
          Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="user-detail">
        <h1>{user.name}</h1>
        <div className="detail-info">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
        <Link to="/users" className="btn btn-primary">
          Go Back
        </Link>
      </div>
    </div>
  );
}

export default UserDetail;
