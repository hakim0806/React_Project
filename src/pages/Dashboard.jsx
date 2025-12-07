import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../style/Dashboard.css';

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Mock data for orders
    const mockOrders = [
      { id: 1, postId: 1, title: 'Understanding React Hooks', date: '2023-12-01', amount: 19.99, status: 'Completed' },
      { id: 2, postId: 3, title: 'Advanced JavaScript Patterns', date: '2023-11-28', amount: 49.99, status: 'Processing' },
      { id: 3, postId: 5, title: 'CSS Grid Masterclass', date: '2023-11-25', amount: 29.99, status: 'Completed' },
    ];
    
    setOrders(mockOrders);
  }, []);

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="page-title">Your Dashboard</h1>
          <p className="page-subtitle">Welcome back! Here's your activity overview.</p>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-stats">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <h3>Total Orders</h3>
                <p className="stat-number">{orders.length}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>Total Spent</h3>
                <p className="stat-number">
                  ${orders.reduce((sum, order) => sum + order.amount, 0).toFixed(2)}
                </p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-info">
                <h3>Active Content</h3>
                <p className="stat-number">{orders.filter(o => o.status === 'Completed').length}</p>
              </div>
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Recent Orders</h2>
            {orders.length === 0 ? (
              <div className="empty-state">
                <p>No orders yet. Start exploring our content!</p>
                <Link to="/blog" className="btn-primary">
                  Browse Content
                </Link>
              </div>
            ) : (
              <div className="orders-table">
                <table>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Content</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td>#{order.id}</td>
                        <td>
                          <Link to={`/post/${order.postId}`}>{order.title}</Link>
                        </td>
                        <td>{order.date}</td>
                        <td>${order.amount.toFixed(2)}</td>
                        <td>
                          <span className={`status-badge status-${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>
                          <Link to={`/order/${order.postId}`} className="btn-view">
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="dashboard-section">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <Link to="/blog" className="quick-action-card">
                <div className="quick-action-icon">🔍</div>
                <h3>Browse Content</h3>
                <p>Discover new articles and tutorials</p>
              </Link>
              <Link to="/" className="quick-action-card">
                <div className="quick-action-icon">⭐</div>
                <h3>Featured Posts</h3>
                <p>Check out trending content</p>
              </Link>
              <div className="quick-action-card">
                <div className="quick-action-icon">⚙️</div>
                <h3>Settings</h3>
                <p>Manage your account settings</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;