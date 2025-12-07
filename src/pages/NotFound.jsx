import React from 'react';
import { Link } from 'react-router-dom';
import '../style/NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="container">
        <div className="not-found-content">
          <div className="error-code">404</div>
          <h1 className="error-title">Page Not Found</h1>
          <p className="error-message">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="error-actions">
            <Link to="/" className="btn-home">
              ← Back to Home
            </Link>
            <Link to="/blog" className="btn-blog">
              Browse Blog
            </Link>
          </div>
          <div className="error-suggestions">
            <p>Here are some helpful links instead:</p>
            <div className="suggestion-links">
              <Link to="/">Home</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/login">Login</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;