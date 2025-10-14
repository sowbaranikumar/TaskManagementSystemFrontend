import React from 'react';
function LoadingSpinner(){
  return (
    <div className="container mt-5">
      <div className="text-center">
        <div className="spinner-border text-primary" role="status" style={{ width:'3rem',height:'3rem'}}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading tasks...</p>
      </div>
    </div>
  );
}

export default LoadingSpinner