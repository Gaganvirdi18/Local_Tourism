import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

function AdminBlogs() {
    const { token } = useAuth();
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBlogs = useCallback(async () => {
        try {
            const response = await fetch('http://localhost:5000/api/admin/blogs', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                setBlogs(data);
            } else {
                console.error('Failed to fetch blogs');
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
        } finally {
            setLoading(false);
        }
    }, [token]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this blog post?')) {
            try {
                const response = await fetch(`http://localhost:5000/api/admin/blogs/${id}`, {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                
                if (response.ok) {
                    fetchBlogs();
                    alert('Blog post deleted successfully!');
                } else {
                    alert('Failed to delete blog post');
                }
            } catch (error) {
                console.error('Error deleting blog post:', error);
                alert('Error deleting blog post');
            }
        }
    };

    const handleTogglePublish = async (id, currentStatus) => {
        try {
            const response = await fetch(`http://localhost:5000/api/admin/blogs/${id}/publish`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ published: !currentStatus })
            });
            
            if (response.ok) {
                fetchBlogs();
                alert(`Blog post ${!currentStatus ? 'published' : 'unpublished'} successfully!`);
            } else {
                alert('Failed to update blog post');
            }
        } catch (error) {
            console.error('Error updating blog post:', error);
            alert('Error updating blog post');
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, [fetchBlogs]);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <div style={{ 
            paddingTop: '120px', 
            minHeight: '100vh', 
            backgroundColor: '#f8f9fa',
            color: '#000000'
        }}>
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 style={{ color: '#2c3e50', fontWeight: '600' }}>Manage Blog Posts</h2>
                    <Link to="/admin/blogs/add" className="btn btn-success">
                        <i className="bi bi-plus-circle me-2"></i>Add New Post
                    </Link>
                </div>
                
                <Link to="/admin" className="btn btn-outline-secondary mb-3">
                    <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
                </Link>

                {/* Summary Cards */}
                <div className="row mb-4">
                    <div className="col-md-3">
                        <div className="card bg-primary text-white">
                            <div className="card-body text-center">
                                <h4>{blogs.length}</h4>
                                <p className="mb-0">Total Posts</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card bg-success text-white">
                            <div className="card-body text-center">
                                <h4>{blogs.filter(blog => blog.published).length}</h4>
                                <p className="mb-0">Published</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card bg-warning text-white">
                            <div className="card-body text-center">
                                <h4>{blogs.filter(blog => !blog.published).length}</h4>
                                <p className="mb-0">Drafts</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="card bg-info text-white">
                            <div className="card-body text-center">
                                <h4>{blogs.reduce((sum, blog) => sum + (blog.views || 0), 0)}</h4>
                                <p className="mb-0">Total Views</p>
                            </div>
                        </div>
                    </div>
                </div>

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
                                <i className="bi bi-journal-text me-2"></i>Blog Posts
                            </h5>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th style={{ color: '#2c3e50' }}>Image</th>
                                            <th style={{ color: '#2c3e50' }}>Title</th>
                                            <th style={{ color: '#2c3e50' }}>Category</th>
                                            <th style={{ color: '#2c3e50' }}>Author</th>
                                            <th style={{ color: '#2c3e50' }}>Views</th>
                                            <th style={{ color: '#2c3e50' }}>Likes</th>
                                            <th style={{ color: '#2c3e50' }}>Status</th>
                                            <th style={{ color: '#2c3e50' }}>Date</th>
                                            <th style={{ color: '#2c3e50' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {blogs.length === 0 ? (
                                            <tr>
                                                <td colSpan="9" className="text-center py-4">
                                                    <div style={{ color: '#666' }}>
                                                        <i className="bi bi-journal-x" style={{ fontSize: '3rem', color: '#ccc' }}></i>
                                                        <p className="mt-2">No blog posts found</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : (
                                            blogs.map(blog => (
                                                <tr key={blog._id}>
                                                    <td>
                                                        <img 
                                                            src={blog.image} 
                                                            alt={blog.title}
                                                            style={{ 
                                                                width: '60px', 
                                                                height: '40px', 
                                                                objectFit: 'cover',
                                                                borderRadius: '4px'
                                                            }}
                                                            onError={(e) => {
                                                                e.target.src = '/assets/blog1.webp';
                                                            }}
                                                        />
                                                    </td>
                                                    <td style={{ color: '#2c3e50' }}>
                                                        <div style={{ maxWidth: '200px' }}>
                                                            <strong>{blog.title.length > 30 ? blog.title.substring(0, 30) + '...' : blog.title}</strong>
                                                            <br />
                                                            <small className="text-muted">
                                                                {blog.excerpt.length > 50 ? blog.excerpt.substring(0, 50) + '...' : blog.excerpt}
                                                            </small>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span className="badge bg-secondary">{blog.category}</span>
                                                    </td>
                                                    <td style={{ color: '#2c3e50' }}>{blog.author?.name || 'Admin'}</td>
                                                    <td style={{ color: '#2c3e50' }}>{blog.views || 0}</td>
                                                    <td style={{ color: '#2c3e50' }}>{blog.likes || 0}</td>
                                                    <td>
                                                        <span className={`badge ${blog.published ? 'bg-success' : 'bg-warning'}`}>
                                                            {blog.published ? 'Published' : 'Draft'}
                                                        </span>
                                                    </td>
                                                    <td style={{ color: '#666' }}>
                                                        {formatDate(blog.createdAt)}
                                                    </td>
                                                    <td>
                                                        <div className="btn-group btn-group-sm" role="group">
                                                            <Link
                                                                to={`/blog/${blog._id}`}
                                                                className="btn btn-outline-info"
                                                                title="View Post"
                                                                target="_blank"
                                                            >
                                                                <i className="bi bi-eye"></i>
                                                            </Link>
                                                            
                                                            <button
                                                                className={`btn ${blog.published ? 'btn-outline-warning' : 'btn-outline-success'}`}
                                                                onClick={() => handleTogglePublish(blog._id, blog.published)}
                                                                title={blog.published ? 'Unpublish' : 'Publish'}
                                                            >
                                                                <i className={`bi ${blog.published ? 'bi-eye-slash' : 'bi-check-circle'}`}></i>
                                                            </button>
                                                            
                                                            <button
                                                                className="btn btn-outline-danger"
                                                                onClick={() => handleDelete(blog._id)}
                                                                title="Delete Post"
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
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminBlogs;
