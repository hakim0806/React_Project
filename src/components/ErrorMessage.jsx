import React from 'react';
// import './ErrorMessage.css';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-message-container">
      <div className="error-icon">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="48" 
          height="48" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      
      <h2 className="error-title">Oops! Something went wrong</h2>
      
      <div className="error-details">
        <p className="error-text">{message || 'An unexpected error occurred.'}</p>
        
        <div className="error-suggestions">
          <p>Here's what you can try:</p>
          <ul className="suggestion-list">
            <li>Check your internet connection</li>
            <li>Refresh the page</li>
            <li>Try again in a few minutes</li>
          </ul>
        </div>
      </div>
      
      <div className="error-actions">
        {onRetry && (
          <button 
            onClick={onRetry} 
            className="retry-button"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="retry-icon"
            >
              <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
            </svg>
            Try Again
          </button>
        )}
        
        <button 
          onClick={() => window.location.reload()} 
          className="refresh-button"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="refresh-icon"
          >
            <path d="M21 2v6h-6"/>
            <path d="M3 12a9 9 0 0 1 15-6.7L21 8"/>
            <path d="M3 22v-6h6"/>
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
          </svg>
          Refresh Page
        </button>
        
        <button 
          onClick={() => window.history.back()} 
          className="back-button"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="back-icon"
          >
            <path d="m15 18-6-6 6-6"/>
          </svg>
          Go Back
        </button>
      </div>
      
      <div className="error-footer">
        <p>
          If the problem persists, please contact support at{' '}
          <a href="mailto:support@blogsphere.com" className="support-link">
            support@blogsphere.com
          </a>
        </p>
      </div>
    </div>
  );
};

// Prop types for better validation
ErrorMessage.defaultProps = {
  message: 'An unexpected error occurred while loading the content.',
  onRetry: null,
};

export default ErrorMessage;