import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../style/Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        const data = await response.json();
        
        // Add some mock data for images and categories
        const postsWithDetails = data.map(post => ({
          ...post,
          image: `https://picsum.photos/seed/${post.id}/400/300`,
          category: ['Technology', 'Lifestyle', 'Business', 'Health'][post.id % 4],
          date: new Date(Date.now() - post.id * 86400000).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          })
        }));
        
        setPosts(postsWithDetails);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to BlogSphere</h1>
          <p className="hero-subtitle">
            Discover amazing articles, tutorials, and insights from our community of writers.
          </p>
          <button className="hero-cta">Start Reading</button>
        </div>
      </section>

      <section className="featured-posts">
        <div className="container">
          <h2 className="section-title">Featured Posts</h2>
          
          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : (
            <div className="posts-grid">
              {posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose BlogSphere?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Quality Content</h3>
              <p>Curated articles from expert writers in various fields.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Loading</h3>
              <p>Optimized for the best reading experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Read anywhere, anytime on any device.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;