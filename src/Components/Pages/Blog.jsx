import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import blogAuthor from './../../assets/blog-author.jpeg';

function Blog() {
    const [blogs, setBlogs] = useState([]);
    const [categories, setCategories] = useState([]);
    const [recentPosts, setRecentPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    useEffect(() => {
        fetchBlogs();
        fetchCategories();
        fetchRecentPosts();
    }, [selectedCategory]);

    const fetchBlogs = async () => {
        try {
            const categoryQuery = selectedCategory ? `?category=${selectedCategory}` : '';
            const response = await fetch(`http://localhost:5000/api/blogs${categoryQuery}`);
            const data = await response.json();
            setBlogs(data.blogs || []);
        } catch (error) {
            console.error('Error fetching blogs:', error);
            // Fallback to static content if API fails
            setBlogs([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/blogs/categories/all');
            const data = await response.json();
            setCategories(data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setCategories([
                { _id: 'Adventure', count: 2 },
                { _id: 'City Tours', count: 4 },
                { _id: 'Cruises Tour', count: 3 },
                { _id: 'Sea Tour', count: 2 }
            ]);
        }
    };

    const fetchRecentPosts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/blogs/recent/posts?limit=4');
            const data = await response.json();
            setRecentPosts(data);
        } catch (error) {
            console.error('Error fetching recent posts:', error);
            setRecentPosts([]);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const truncateContent = (content, maxLength = 200) => {
        // Remove HTML tags for excerpt
        const textContent = content.replace(/<[^>]+>/g, '');
        return textContent.length > maxLength 
            ? textContent.substring(0, maxLength) + '...' 
            : textContent;
    };

    const filteredBlogs = blogs.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <>
            {/* Page Section */}
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>Blog</h2>
                        <ul>
                            <li>
                                <Link to="/">Home</Link> &nbsp;
                            </li>
                            <li>
                                <i className="bi bi-gear fs-6 pe-2"></i>
                                Blog
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <section className="blog py-5">
                <div className="container">
                    <div className="row g-4 blog-page">
                        <div className="col-lg-8">
                            {loading ? (
                                <div className="text-center py-5">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                    <p className="mt-3">Loading blog posts...</p>
                                </div>
                            ) : filteredBlogs.length === 0 ? (
                                <div className="text-center py-5">
                                    <h4>No blog posts found</h4>
                                    <p>Try adjusting your search or check back later for new content.</p>
                                </div>
                            ) : (
                                filteredBlogs.map((blog) => (
                                    <div key={blog._id} className="col-lg-12">
                                        <div className="blog-card mb-4 shadow">
                                            <img 
                                                src={blog.image} 
                                                className="card-img-top img-fluid" 
                                                alt={blog.title}
                                                onError={(e) => {
                                                    e.target.src = '/assets/blog1.webp'; // Fallback image
                                                }}
                                            />
                                            <div className="blog-card-body p-4">
                                                <div className="d-flex align-items-center justify-content-between mb-3">
                                                    <div className="blog-img mt-4">
                                                        <img 
                                                            src={blog.author?.avatar || blogAuthor} 
                                                            className="me-3" 
                                                            alt={blog.author?.name || "Author"} 
                                                        />
                                                        <small className="text-muted">
                                                            By {blog.author?.name || 'Admin'} • {formatDate(blog.publishedAt)}
                                                        </small>
                                                    </div>
                                                    <div className="blog-meta">
                                                        <span className="badge bg-primary me-2">{blog.category}</span>
                                                        <small className="text-muted">
                                                            <i className="bi bi-eye me-1"></i>{blog.views} views
                                                        </small>
                                                    </div>
                                                </div>
                                                <h3 className="card-title fw-bold mb-3">{blog.title}</h3>
                                                <p className="card-text mb-3">
                                                    {blog.excerpt || truncateContent(blog.content)}
                                                </p>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <Link 
                                                        to={`/blog/${blog._id}`} 
                                                        className="btn btn-outline-primary"
                                                    >
                                                        Read More <i className="bi bi-arrow-up-right ms-2"></i>
                                                    </Link>
                                                    <div className="blog-actions">
                                                        <button className="btn btn-sm btn-outline-secondary me-2">
                                                            <i className="bi bi-heart me-1"></i>{blog.likes}
                                                        </button>
                                                        <button className="btn btn-sm btn-outline-secondary">
                                                            <i className="bi bi-chat me-1"></i>{blog.comments?.length || 0}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="col-lg-4">
                            <div className="details mb-4">
                                <h4>Search</h4>
                                <div className="input-group">
                                    <input 
                                        type="search" 
                                        className="form-control" 
                                        placeholder="Search blog posts..." 
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    <button className="btn" type="button">
                                        <i className="bi bi-search"></i>
                                    </button>
                                </div>
                            </div>
                            
                            <div className="categories-card border-0 mb-4">
                                <h5 className="fw-bold mb-3">Categories</h5>
                                <ul className="list-group mb-0">
                                    <li className="d-flex justify-content-between align-items-center py-2 border-top">
                                        <div className="d-flex align-items-center">
                                            <i className="bi bi-asterisk me-2"></i>
                                            <button 
                                                className="btn btn-link text-decoration-none p-0"
                                                onClick={() => setSelectedCategory('')}
                                                style={{ color: selectedCategory === '' ? '#0d6efd' : 'inherit' }}
                                            >
                                                All Categories
                                            </button>
                                        </div>
                                        <span>{blogs.length}</span>
                                    </li>
                                    {categories.map((category) => (
                                        <li key={category._id} className="d-flex justify-content-between align-items-center py-2 border-top">
                                            <div className="d-flex align-items-center">
                                                <i className="bi bi-asterisk me-2"></i>
                                                <button 
                                                    className="btn btn-link text-decoration-none p-0"
                                                    onClick={() => setSelectedCategory(category._id)}
                                                    style={{ color: selectedCategory === category._id ? '#0d6efd' : 'inherit' }}
                                                >
                                                    {category._id}
                                                </button>
                                            </div>
                                            <span>{category.count}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            <div className="recent-card">
                                <h4>Recent Posts</h4>
                                {recentPosts.map((post) => (
                                    <div key={post._id} className="d-flex mb-4">
                                        <img 
                                            src={post.image} 
                                            className="me-3 img-fluid" 
                                            alt={post.title}
                                            style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                                            onError={(e) => {
                                                e.target.src = '/assets/blog1.webp';
                                            }}
                                        />
                                        <div>
                                            <small className="d-block">
                                                <i className="bi bi-calendar2-week me-1"></i>
                                                {formatDate(post.publishedAt)}
                                            </small>
                                            <Link 
                                                to={`/blog/${post._id}`} 
                                                className="text-decoration-none"
                                            >
                                                {post.title.length > 40 ? post.title.substring(0, 40) + '...' : post.title}
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section >
        </>
    )
}

export default Blog