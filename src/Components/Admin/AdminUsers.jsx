import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function AdminUsers() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/users', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      } else {
        console.error('Failed to fetch users');
        // Mock data for demonstration
        setUsers([
          { 
            id: 1, 
            name: 'John Doe', 
            email: 'john@example.com', 
            isAdmin: false, 
            createdAt: '2024-01-15',
            status: 'active'
          },
          { 
            id: 2, 
            name: 'Jane Smith', 
            email: 'jane@example.com', 
            isAdmin: false, 
            createdAt: '2024-01-20',
            status: 'active'
          },
          { 
            id: 3, 
            name: 'Admin User', 
            email: 'admin@example.com', 
            isAdmin: true, 
            createdAt: '2024-01-01',
            status: 'active'
          },
          { 
            id: 4, 
            name: 'Mike Johnson', 
            email: 'mike@example.com', 
            isAdmin: false, 
            createdAt: '2024-02-05',
            status: 'inactive'
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      // Mock data for demonstration
      setUsers([
        { 
          id: 1, 
          name: 'John Doe', 
          email: 'john@example.com', 
          isAdmin: false, 
          createdAt: '2024-01-15',
          status: 'active'
        },
        { 
          id: 2, 
          name: 'Jane Smith', 
          email: 'jane@example.com', 
          isAdmin: false, 
          createdAt: '2024-01-20',
          status: 'active'
        },
        { 
          id: 3, 
          name: 'Admin User', 
          email: 'admin@example.com', 
          isAdmin: true, 
          createdAt: '2024-01-01',
          status: 'active'
        }
      ]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const handleToggleStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    const action = newStatus === 'active' ? 'activate' : 'deactivate';
    
    if (window.confirm(`Are you sure you want to ${action} this user?`)) {
      try {
        const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/status`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status: newStatus })
        });
        
        if (response.ok) {
          // Update local state
          setUsers(users.map(user => 
            user.id === userId ? { ...user, status: newStatus } : user
          ));
          alert(`User ${action}d successfully!`);
        } else {
          alert(`Failed to ${action} user`);
        }
      } catch (error) {
        console.error(`Error ${action}ing user:`, error);
        alert(`Error ${action}ing user`);
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.ok) {
          setUsers(users.filter(user => user.id !== userId));
          alert('User deleted successfully!');
        } else {
          alert('Failed to delete user');
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
      }
    }
  };

  const handleToggleAdmin = async (userId, currentAdminStatus) => {
    const newAdminStatus = !currentAdminStatus;
    const action = newAdminStatus ? 'grant admin privileges to' : 'remove admin privileges from';
    
    if (window.confirm(`Are you sure you want to ${action} this user?`)) {
      try {
        const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/admin`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ isAdmin: newAdminStatus })
        });
        
        if (response.ok) {
          setUsers(users.map(user => 
            user.id === userId ? { ...user, isAdmin: newAdminStatus } : user
          ));
          alert(`Admin privileges ${newAdminStatus ? 'granted' : 'removed'} successfully!`);
        } else {
          alert('Failed to update admin privileges');
        }
      } catch (error) {
        console.error('Error updating admin privileges:', error);
        alert('Error updating admin privileges');
      }
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <div style={{ 
      paddingTop: '120px', 
      minHeight: '100vh', 
      backgroundColor: '#f8f9fa',
      color: '#000000'
    }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 style={{ color: '#2c3e50', fontWeight: '600' }}>Manage Users</h2>
          <div className="badge bg-info text-dark fs-6">
            Total Users: {users.length}
          </div>
        </div>
        
        <Link to="/admin" className="btn btn-outline-secondary mb-3">
          <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
        </Link>

        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="card-title mb-0">
                <i className="bi bi-people-fill me-2"></i>User Management
              </h5>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th style={{ color: '#2c3e50' }}>ID</th>
                      <th style={{ color: '#2c3e50' }}>Name</th>
                      <th style={{ color: '#2c3e50' }}>Email</th>
                      <th style={{ color: '#2c3e50' }}>Role</th>
                      <th style={{ color: '#2c3e50' }}>Status</th>
                      <th style={{ color: '#2c3e50' }}>Joined</th>
                      <th style={{ color: '#2c3e50' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center py-4">
                          <div style={{ color: '#666' }}>
                            <i className="bi bi-people" style={{ fontSize: '3rem', color: '#ccc' }}></i>
                            <p className="mt-2">No users found</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      users.map(user => (
                        <tr key={user.id}>
                          <td style={{ color: '#2c3e50', fontWeight: '500' }}>{user.id}</td>
                          <td style={{ color: '#2c3e50' }}>{user.name}</td>
                          <td style={{ color: '#666' }}>{user.email}</td>
                          <td>
                            <span className={`badge ${user.isAdmin ? 'bg-danger' : 'bg-primary'}`}>
                              {user.isAdmin ? 'Admin' : 'User'}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${user.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                              {user.status || 'active'}
                            </span>
                          </td>
                          <td style={{ color: '#666' }}>
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td>
                            <div className="btn-group btn-group-sm" role="group">
                              <button
                                className={`btn ${user.status === 'active' ? 'btn-outline-warning' : 'btn-outline-success'}`}
                                onClick={() => handleToggleStatus(user.id, user.status || 'active')}
                                title={user.status === 'active' ? 'Deactivate User' : 'Activate User'}
                              >
                                <i className={`bi ${user.status === 'active' ? 'bi-pause' : 'bi-play'}`}></i>
                              </button>
                              
                              <button
                                className={`btn ${user.isAdmin ? 'btn-outline-secondary' : 'btn-outline-primary'}`}
                                onClick={() => handleToggleAdmin(user.id, user.isAdmin)}
                                title={user.isAdmin ? 'Remove Admin' : 'Make Admin'}
                              >
                                <i className={`bi ${user.isAdmin ? 'bi-shield-slash' : 'bi-shield-check'}`}></i>
                              </button>
                              
                              <button
                                className="btn btn-outline-danger"
                                onClick={() => handleDeleteUser(user.id)}
                                title="Delete User"
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer bg-light text-muted">
              <small>
                <i className="bi bi-info-circle me-1"></i>
                Click actions to manage user permissions and status
              </small>
            </div>
          </div>
        )}

        {/* Summary Cards */}
        <div className="row mt-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <div>
                    <h4>{users.filter(u => u.isAdmin).length}</h4>
                    <p className="mb-0">Admins</p>
                  </div>
                  <div className="align-self-center">
                    <i className="bi bi-shield-check" style={{ fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <div>
                    <h4>{users.filter(u => u.status === 'active' || !u.status).length}</h4>
                    <p className="mb-0">Active Users</p>
                  </div>
                  <div className="align-self-center">
                    <i className="bi bi-person-check" style={{ fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-dark">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <div>
                    <h4>{users.filter(u => u.status === 'inactive').length}</h4>
                    <p className="mb-0">Inactive Users</p>
                  </div>
                  <div className="align-self-center">
                    <i className="bi bi-person-x" style={{ fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <div>
                    <h4>{users.length}</h4>
                    <p className="mb-0">Total Users</p>
                  </div>
                  <div className="align-self-center">
                    <i className="bi bi-people-fill" style={{ fontSize: '2rem' }}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminUsers;
