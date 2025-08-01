import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function AdminRoute({ children }) {
  const { user, token } = useAuth();

  // Debug logging
  console.log('AdminRoute Debug:', { 
    user, 
    token, 
    isAdmin: user?.isAdmin,
    userType: typeof user?.isAdmin,
    userKeys: user ? Object.keys(user) : 'no user'
  });

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // More forgiving check - handle both boolean true and string "true"
  const isAdmin = user?.isAdmin === true || user?.isAdmin === "true";

  if (!isAdmin) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">
          <h4>Access Denied</h4>
          <p>You need administrator privileges to access this page.</p>
          <p>Debug: user = {JSON.stringify(user)}</p>
          <p>Debug: isAdmin = {JSON.stringify(user?.isAdmin)}</p>
          <p>Debug: type of isAdmin = {typeof user?.isAdmin}</p>
        </div>
      </div>
    );
  }

  return children;
}

export default AdminRoute;
