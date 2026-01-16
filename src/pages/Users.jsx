import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Pages.css';

function Users() {
  const users = [
    { id: 1, name: 'Jerin Sebastian', email: 'jerin@example.com' },
    { id: 2, name: 'raphina', email: 'raphaa@example.com' },
    { id: 3, name: 'Edward Elric', email: 'edw@example.com' },
    { id: 4, name: 'Bojan Krkić', email: 'bojah@example.com' },
  ];

  return (
    <div className="page-container">
      <h1>Users</h1>
      <p>Click on any user to view their details</p>
      <div className="users-grid">
        {users.map((user) => (
          <Link
            to={`/users/${user.id}`}
            key={user.id}
            className="user-card"
          >
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Users;
