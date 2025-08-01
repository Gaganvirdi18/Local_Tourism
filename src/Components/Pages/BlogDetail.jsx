import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function BlogDetail() {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [recentPosts, setRecentPosts] = useState([]);
    const [comment, setComment] = useState({ user: '', email: '', comment: '' });

    useEffect(() => {
        fetchBlog();
        fetchRecentPosts();
    }, [id]);

    const fetchBlog = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/blogs/${id}`);
            if (response.ok) {
                const data = await response.json();
                setBlog(data);
            } else {
                setBlog(null);
            }
        } catch (error) {
            console.error('Error fetching blog:', error);
            setBlog(null);
        } finally {
            setLoading(false);
        }
    };

    const fetchRecentPosts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/blogs/recent/posts?limit=4');
            const data = await response.json();
            setRecentPosts(data);
        } catch (error) {
            console.error('Error fetching recent posts:', error);
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/blogs/${id}/comments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(comment)
            });
            
            if (response.ok) {
                // Refresh blog to show new comment
                fetchBlog();
                setComment({ user: '', email: '', comment: '' });
            }
        } catch (error) {
            console.error('Error posting comment:', error);
        }
    };

    const handleLike = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/blogs/${id}/like`, {
                method: 'POST'
            });
            
            if (response.ok) {
                fetchBlog(); // Refresh to show updated like count
            }
        } catch (error) {
            console.error('Error liking post:', error);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="container my-5 py-5">
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3">Loading blog post...</p>
                </div>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="container my-5 py-5">
                <div className="text-center">
                    <h2>Blog post not found</h2>
                    <p>The blog post you're looking for doesn't exist.</p>
                    <Link to="/blog" className="btn btn-primary">Back to Blog</Link>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* Page Section */}
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>{blog.title}</h2>
                        <ul>
                            <li>
                                <Link to="/">Home</Link> &nbsp;
                            </li>
                            <li>
                                <Link to="/blog">Blog</Link> &nbsp;
                            </li>
                            <li>
                                <i className="bi bi-gear fs-6 pe-2"></i>
                                {blog.title.length > 30 ? blog.title.substring(0, 30) + '...' : blog.title}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <section className="blog-detail py-5">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <article className="blog-post">
                                <div className="blog-header mb-4">
                                    <img 
                                        src={blog.image} 
                                        className="img-fluid rounded mb-4" 
                                        alt={blog.title}
                                        style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                                    />
                                    
                                    <div className="blog-meta mb-3">
                                        <div className="d-flex align-items-center mb-3">
                                            <img 
                                                src={blog.author?.avatar || '/assets/blog-author.jpeg'} 
                                                className="rounded-circle me-3" 
                                                alt={blog.author?.name}
                                                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                            />
                                            <div>
                                                <h6 className="mb-0">{blog.author?.name || 'Admin'}</h6>
                                                <small className="text-muted">Published on {formatDate(blog.publishedAt)}</small>
                                            </div>
                                        </div>
                                        
                                        <div className="d-flex align-items-center flex-wrap gap-3">
                                            <span className="badge bg-primary">{blog.category}</span>
                                            <small className="text-muted">
                                                <i className="bi bi-eye me-1"></i>{blog.views} views
                                            </small>
                                            <small className="text-muted">
                                                <i className="bi bi-heart me-1"></i>{blog.likes} likes
                                            </small>
                                            <small className="text-muted">
                                                <i className="bi bi-chat me-1"></i>{blog.comments?.length || 0} comments
                                            </small>
                                        </div>
                                    </div>
                                    
                                    <h1 className="blog-title">{blog.title}</h1>
                                </div>

                                <div className="blog-content mb-5">
                                    <div dangerouslySetInnerHTML={{ __html: blog.content }}></div>
                                </div>

                                <div className="blog-tags mb-4">
                                    <h6>Tags:</h6>
                                    <div className="d-flex flex-wrap gap-2">
                                        {blog.tags?.map((tag, index) => (
                                            <span key={index} className="badge bg-secondary">{tag}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="blog-actions mb-5 text-center">
                                    <button 
                                        className="btn btn-outline-primary me-3"
                                        onClick={handleLike}
                                    >
                                        <i className="bi bi-heart me-2"></i>Like this post ({blog.likes})
                                    </button>
                                    <button className="btn btn-outline-secondary">
                                        <i className="bi bi-share me-2"></i>Share
                                    </button>
                                </div>

                                {/* Comments Section */}
                                <div className="comments-section">
                                    <h4 className="mb-4">Comments ({blog.comments?.length || 0})</h4>
                                    
                                    {/* Existing Comments */}
                                    {blog.comments?.map((comment, index) => (
                                        <div key={index} className="comment mb-4 p-3 bg-light rounded">
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <h6 className="mb-0">{comment.user}</h6>
                                                <small className="text-muted">{formatDate(comment.date)}</small>
                                            </div>
                                            <p className="mb-0">{comment.comment}</p>
                                        </div>
                                    ))}

                                    {/* Comment Form */}
                                    <div className="comment-form mt-5">
                                        <h5 className="mb-3">Leave a Comment</h5>
                                        <form onSubmit={handleCommentSubmit}>
                                            <div className="row mb-3">
                                                <div className="col-md-6">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Your Name"
                                                        value={comment.user}
                                                        onChange={(e) => setComment({...comment, user: e.target.value})}
                                                        required
                                                    />
                                                </div>
                                                <div className="col-md-6">
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        placeholder="Your Email"
                                                        value={comment.email}
                                                        onChange={(e) => setComment({...comment, email: e.target.value})}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="mb-3">
                                                <textarea
                                                    className="form-control"
                                                    rows="4"
                                                    placeholder="Your Comment"
                                                    value={comment.comment}
                                                    onChange={(e) => setComment({...comment, comment: e.target.value})}
                                                    required
                                                ></textarea>
                                            </div>
                                            <button type="submit" className="btn btn-primary">
                                                Post Comment
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </article>
                        </div>

                        {/* Sidebar */}
                        <div className="col-lg-4">
                            <div className="recent-card">
                                <h4 className="mb-4">Recent Posts</h4>
                                {recentPosts.map((post) => (
                                    <div key={post._id} className="d-flex mb-4">
                                        <img 
                                            src={post.image} 
                                            className="me-3 img-fluid" 
                                            alt={post.title}
                                            style={{ width: '80px', height: '60px', objectFit: 'cover' }}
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
            </section>
        </>
    );
}

export default BlogDetail;
