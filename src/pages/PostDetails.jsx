import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../style/PostDetails.css';

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        setLoading(true);
        
        // Fetch post
        const postResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!postResponse.ok) throw new Error('Post not found');
        const postData = await postResponse.json();
        
        // Fetch comments
        const commentsResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
        const commentsData = await commentsResponse.json();
        
        // Fetch related posts
        const relatedResponse = await fetch(`https://jsonplaceholder.typicode.com/posts?_start=${Math.max(0, id-3)}&_limit=3`);
        const relatedData = await relatedResponse.json();
        
        // Add mock data
        const postWithDetails = {
          ...postData,
          image: `https://picsum.photos/seed/${id}/800/400`,
          category: ['Technology', 'Lifestyle', 'Business', 'Health'][id % 4],
          date: new Date(Date.now() - id * 86400000).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          }),
          author: 'John Doe',
          readTime: '5 min read'
        };
        
        setPost(postWithDetails);
        setComments(commentsData.slice(0, 5));
        setRelatedPosts(relatedData.map(p => ({
          ...p,
          image: `https://picsum.photos/seed/${p.id}/200/150`,
          category: ['Technology', 'Lifestyle', 'Business', 'Health'][p.id % 4]
        })));
        
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPostDetails();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!post) return <ErrorMessage message="Post not found" />;

  return (
    <div className="post-details">
      <div className="container">
        <article className="post-content">
          <div className="post-header">
            <div className="post-meta">
              <span className="post-category">{post.category}</span>
              <span className="post-date">{post.date}</span>
              <span className="post-read-time">{post.readTime}</span>
            </div>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-author">
              <div className="author-avatar">JD</div>
              <div className="author-info">
                <span className="author-name">{post.author}</span>
                <span className="author-bio">Senior Writer</span>
              </div>
            </div>
          </div>

          <div className="post-image">
            <img src={post.image} alt={post.title} />
          </div>

          <div className="post-body">
            <p>{post.body}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
            
            <div className="order-section">
              <h3>Want to learn more?</h3>
              <p>Order our premium content package for in-depth analysis and additional resources.</p>
              <Link to={`/order/${id}`} className="order-cta">
                Order Premium Content
              </Link>
            </div>
          </div>

          <div className="post-comments">
            <h3>Comments ({comments.length})</h3>
            {comments.map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <strong>{comment.name}</strong>
                  <span className="comment-email">{comment.email}</span>
                </div>
                <p className="comment-body">{comment.body}</p>
              </div>
            ))}
          </div>
        </article>

        <aside className="sidebar">
          <div className="related-posts">
            <h3>Related Posts</h3>
            {relatedPosts.map(relatedPost => (
              <div key={relatedPost.id} className="related-post">
                <img src={relatedPost.image} alt={relatedPost.title} />
                <div className="related-post-content">
                  <h4>
                    <Link to={`/post/${relatedPost.id}`}>
                      {relatedPost.title.substring(0, 50)}...
                    </Link>
                  </h4>
                  <span className="related-post-category">{relatedPost.category}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PostDetails;