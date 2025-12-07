import React from 'react';
import "../style/LoadingSpinner.css";

const LoadingSpinner = ({ size = 'medium', text = 'Loading...', fullPage = false }) => {
  // Size configurations
  const sizeConfig = {
    small: {
      spinnerSize: 30,
      textSize: '0.875rem',
    },
    medium: {
      spinnerSize: 50,
      textSize: '1rem',
    },
    large: {
      spinnerSize: 80,
      textSize: '1.25rem',
    },
  };

  const { spinnerSize, textSize } = sizeConfig[size];

  // Spinner content
  const spinnerContent = (
    <div className={`spinner-container ${fullPage ? 'full-page' : ''}`}>
      <div className="spinner-wrapper">
        <div 
          className="spinner" 
          style={{ width: `${spinnerSize}px`, height: `${spinnerSize}px` }}
        >
          <div className="spinner-inner">
            <div className="spinner-segment"></div>
            <div className="spinner-segment"></div>
            <div className="spinner-segment"></div>
            <div className="spinner-segment"></div>
          </div>
        </div>
        {text && (
          <div 
            className="spinner-text" 
            style={{ fontSize: textSize }}
          >
            {text}
          </div>
        )}
      </div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="full-page-overlay">
        {spinnerContent}
      </div>
    );
  }

  return spinnerContent;
};

// Prop types for better validation
LoadingSpinner.defaultProps = {
  size: 'medium',
  text: 'Loading...',
  fullPage: false,
};

export default LoadingSpinner;