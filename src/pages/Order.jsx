import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import '../style/Order.css';

const Order = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    package: 'basic'
  });

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!response.ok) throw new Error('Post not found');
        const data = await response.json();
        
        const postWithDetails = {
          ...data,
          image: `https://picsum.photos/seed/${id}/400/300`,
          price: {
            basic: 19.99,
            premium: 49.99,
            enterprise: 99.99
          }
        };
        
        setPost(postWithDetails);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPost();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    alert('Order placed successfully! Redirecting to dashboard...');
    navigate('/dashboard');
  };

  const calculateTotal = () => {
    if (!post) return 0;
    let basePrice = post.price[formData.package];
    return basePrice;
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="order">
      <div className="container">
        <div className="order-header">
          <h1 className="page-title">Order Premium Content</h1>
          <p className="page-subtitle">Complete your purchase for "{post.title}"</p>
        </div>

        <div className="order-content">
          <div className="order-summary">
            <div className="order-preview">
              <img src={post.image} alt={post.title} className="order-preview-image" />
              <h3>{post.title}</h3>
              <p className="order-description">
                Premium content package includes: Full article, downloadable PDF,
                additional resources, and lifetime access.
              </p>
            </div>

            <div className="package-selection">
              <h3>Select Package</h3>
              {['basic', 'premium', 'enterprise'].map(pkg => (
                <label key={pkg} className="package-option">
                  <input
                    type="radio"
                    name="package"
                    value={pkg}
                    checked={formData.package === pkg}
                    onChange={handleInputChange}
                  />
                  <div className="package-info">
                    <span className="package-name">{pkg.charAt(0).toUpperCase() + pkg.slice(1)}</span>
                    <span className="package-price">${post.price[pkg].toFixed(2)}</span>
                  </div>
                  <div className="package-features">
                    {pkg === 'basic' && 'Basic article + PDF'}
                    {pkg === 'premium' && 'Everything in Basic + Video tutorials'}
                    {pkg === 'enterprise' && 'Everything in Premium + 1-on-1 consultation'}
                  </div>
                </label>
              ))}
            </div>

            <div className="order-total">
              <h3>Order Summary</h3>
              <div className="total-line">
                <span>Package:</span>
                <span>${post.price[formData.package].toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Tax:</span>
                <span>${(post.price[formData.package] * 0.1).toFixed(2)}</span>
              </div>
              <div className="total-line total">
                <span>Total:</span>
                <span>${(post.price[formData.package] * 1.1).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form className="order-form" onSubmit={handleSubmit}>
            <h3>Contact Information</h3>
            
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Shipping Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                rows="3"
                placeholder="Enter your shipping address"
              />
            </div>

            <div className="form-actions">
              <Link to={`/post/${id}`} className="btn-back">
                ← Back to Post
              </Link>
              <button type="submit" className="btn-submit">
                Place Order - ${(post.price[formData.package] * 1.1).toFixed(2)}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Order;