import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function AddEditBlog() {
    const { id } = useParams(); // If id exists, we're editing
    const navigate = useNavigate();
    const { token } = useAuth();
    const isEditing = Boolean(id);

    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        image: '',
        category: '',
        tags: '',
        published: false
    });

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const categories = [
        'Travel Tips',
        'Destinations',
        'Local Culture',
        'Food & Dining',
        'Events',
        'History',
        'Nature',
        'Activities'
    ];

    useEffect(() => {
        const fetchBlogPost = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/blogs/${id}`);
                if (response.ok) {
                    const blog = await response.json();
                    setFormData({
                        title: blog.title || '',
                        excerpt: blog.excerpt || '',
                        content: blog.content || '',
                        image: blog.image || '',
                        category: blog.category || '',
                        tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : '',
                        published: blog.published || false
                    });
                } else {
                    console.error('Failed to fetch blog post');
                }
            } catch (error) {
                console.error('Error fetching blog post:', error);
            }
        };

        if (isEditing) {
            fetchBlogPost();
        }
    }, [id, isEditing]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }

        if (!formData.excerpt.trim()) {
            newErrors.excerpt = 'Excerpt is required';
        }

        if (!formData.content.trim()) {
            newErrors.content = 'Content is required';
        }

        if (!formData.image.trim()) {
            newErrors.image = 'Image URL is required';
        }

        if (!formData.category) {
            newErrors.category = 'Category is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const blogData = {
                ...formData,
                tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
            };

            const url = isEditing 
                ? `http://localhost:5000/api/admin/blogs/${id}`
                : 'http://localhost:5000/api/admin/blogs';

            const response = await fetch(url, {
                method: isEditing ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(blogData)
            });

            if (response.ok) {
                alert(`Blog post ${isEditing ? 'updated' : 'created'} successfully!`);
                navigate('/admin/blogs');
            } else {
                const errorData = await response.json();
                alert(`Failed to ${isEditing ? 'update' : 'create'} blog post: ${errorData.message}`);
            }
        } catch (error) {
            console.error(`Error ${isEditing ? 'updating' : 'creating'} blog post:`, error);
            alert(`Error ${isEditing ? 'updating' : 'creating'} blog post`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ 
            paddingTop: '120px', 
            minHeight: '100vh', 
            backgroundColor: '#f8f9fa',
            color: '#000000'
        }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="mb-4">
                            <h2 style={{ color: '#2c3e50', fontWeight: '600' }}>
                                {isEditing ? 'Edit Blog Post' : 'Add New Blog Post'}
                            </h2>
                            <Link to="/admin/blogs" className="btn btn-outline-secondary">
                                <i className="bi bi-arrow-left me-2"></i>Back to Blog Management
                            </Link>
                        </div>

                        <div className="card shadow-sm">
                            <div className="card-header bg-primary text-white">
                                <h5 className="card-title mb-0">
                                    <i className="bi bi-pencil-square me-2"></i>
                                    Blog Post Details
                                </h5>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-md-8">
                                            <div className="mb-3">
                                                <label className="form-label" style={{ color: '#2c3e50', fontWeight: '500' }}>
                                                    Title *
                                                </label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                                                    name="title"
                                                    value={formData.title}
                                                    onChange={handleInputChange}
                                                    placeholder="Enter blog post title"
                                                />
                                                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="mb-3">
                                                <label className="form-label" style={{ color: '#2c3e50', fontWeight: '500' }}>
                                                    Category *
                                                </label>
                                                <select
                                                    className={`form-control ${errors.category ? 'is-invalid' : ''}`}
                                                    name="category"
                                                    value={formData.category}
                                                    onChange={handleInputChange}
                                                >
                                                    <option value="">Select Category</option>
                                                    {categories.map(category => (
                                                        <option key={category} value={category}>{category}</option>
                                                    ))}
                                                </select>
                                                {errors.category && <div className="invalid-feedback">{errors.category}</div>}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label" style={{ color: '#2c3e50', fontWeight: '500' }}>
                                            Excerpt *
                                        </label>
                                        <textarea
                                            className={`form-control ${errors.excerpt ? 'is-invalid' : ''}`}
                                            name="excerpt"
                                            rows="2"
                                            value={formData.excerpt}
                                            onChange={handleInputChange}
                                            placeholder="Brief description of the blog post"
                                        ></textarea>
                                        {errors.excerpt && <div className="invalid-feedback">{errors.excerpt}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label" style={{ color: '#2c3e50', fontWeight: '500' }}>
                                            Content *
                                        </label>
                                        <textarea
                                            className={`form-control ${errors.content ? 'is-invalid' : ''}`}
                                            name="content"
                                            rows="8"
                                            value={formData.content}
                                            onChange={handleInputChange}
                                            placeholder="Write your blog post content here..."
                                        ></textarea>
                                        {errors.content && <div className="invalid-feedback">{errors.content}</div>}
                                    </div>

                                    <div className="row">
                                        <div className="col-md-8">
                                            <div className="mb-3">
                                                <label className="form-label" style={{ color: '#2c3e50', fontWeight: '500' }}>
                                                    Image URL *
                                                </label>
                                                <input
                                                    type="url"
                                                    className={`form-control ${errors.image ? 'is-invalid' : ''}`}
                                                    name="image"
                                                    value={formData.image}
                                                    onChange={handleInputChange}
                                                    placeholder="https://example.com/image.jpg"
                                                />
                                                {errors.image && <div className="invalid-feedback">{errors.image}</div>}
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            {formData.image && (
                                                <div className="mb-3">
                                                    <label className="form-label" style={{ color: '#2c3e50', fontWeight: '500' }}>
                                                        Preview
                                                    </label>
                                                    <div>
                                                        <img
                                                            src={formData.image}
                                                            alt="Preview"
                                                            style={{
                                                                width: '100%',
                                                                height: '80px',
                                                                objectFit: 'cover',
                                                                borderRadius: '4px',
                                                                border: '1px solid #ddd'
                                                            }}
                                                            onError={(e) => {
                                                                e.target.style.display = 'none';
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label" style={{ color: '#2c3e50', fontWeight: '500' }}>
                                            Tags
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="tags"
                                            value={formData.tags}
                                            onChange={handleInputChange}
                                            placeholder="Enter tags separated by commas (e.g., travel, adventure, local)"
                                        />
                                        <div className="form-text">Separate multiple tags with commas</div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="form-check">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                name="published"
                                                checked={formData.published}
                                                onChange={handleInputChange}
                                                id="published"
                                            />
                                            <label className="form-check-label" htmlFor="published" style={{ color: '#2c3e50' }}>
                                                Publish immediately
                                            </label>
                                        </div>
                                    </div>

                                    <div className="d-flex gap-2">
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                    {isEditing ? 'Updating...' : 'Creating...'}
                                                </>
                                            ) : (
                                                <>
                                                    <i className="bi bi-check-circle me-2"></i>
                                                    {isEditing ? 'Update Post' : 'Create Post'}
                                                </>
                                            )}
                                        </button>
                                        <Link to="/admin/blogs" className="btn btn-outline-secondary">
                                            Cancel
                                        </Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddEditBlog;
