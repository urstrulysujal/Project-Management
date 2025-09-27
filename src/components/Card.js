import React from 'react';

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow ${className}`}>
    {children}
  </div>
);

export default Card;
