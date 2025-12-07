import React from 'react';
import { Link } from 'react-router-dom';
import '../style/PostCard.css';

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      <div className="post-card-image">
        <img 
          src={post.image || `https://picsum.photos/seed/${post.id}/300/200`} 
          alt={post.title} 
        />
      </div>
      <div className="post-card-content">
        <div className="post-meta">
          <span className="post-category">{post.category || 'Technology'}</span>
          <span className="post-date">{post.date || 'Dec 1, 2023'}</span>
        </div>
        <h3 className="post-title">
          <Link to={`/post/${post.id}`}>{post.title}</Link>
        </h3>
        <p className="post-excerpt">
          {post.body ? post.body.substring(0, 100) + '...' : 'No content available'}
        </p>
        <div className="post-footer">
          <Link to={`/post/${post.id}`} className="read-more">
            Read More →
          </Link>
          <Link to={`/order/${post.id}`} className="order-btn">
            Order Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;