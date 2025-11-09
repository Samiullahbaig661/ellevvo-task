import React, { useState, useEffect } from 'react';

export default function Overview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    { label: 'Projects', value: 24, change: '+12%', icon: '📊' },
    { label: 'Tasks', value: 156, change: '+8%', icon: '✓' },
    { label: 'Profile Views', value: 892, change: '+24%', icon: '👁' }
  ];

  const activities = [
    { action: 'Completed project review', time: '2 hours ago', type: 'success' },
    { action: 'Updated dashboard design', time: '5 hours ago', type: 'info' },
    { action: 'Team meeting scheduled', time: '1 day ago', type: 'event' },
    { action: 'New task assigned', time: '2 days ago', type: 'task' },
    { action: 'Profile updated', time: '3 days ago', type: 'info' }
  ];

  return (
    <div className="overview-container">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .overview-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f1e8 0%, #e8e4d9 100%);
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .welcome-header {
          margin-bottom: 2.5rem;
          opacity: 0;
          transform: translateY(-20px);
          animation: fadeInDown 0.6s ease forwards;
        }

        .welcome-header h1 {
          font-size: 2.5rem;
          color: #4a5240;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .welcome-header p {
          font-size: 1rem;
          color: #6b7560;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-card {
          background: linear-gradient(135deg, #ffffff 0%, #f9f7f4 100%);
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(74, 82, 64, 0.08);
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.6s ease forwards;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .stat-card:nth-child(1) {
          animation-delay: 0.1s;
        }

        .stat-card:nth-child(2) {
          animation-delay: 0.2s;
        }

        .stat-card:nth-child(3) {
          animation-delay: 0.3s;
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #8b956d 0%, #6b7560 100%);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(74, 82, 64, 0.15);
        }

        .stat-card:hover::before {
          transform: scaleX(1);
        }

        .stat-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          display: inline-block;
          filter: grayscale(0.3);
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: #4a5240;
          margin-bottom: 0.5rem;
          line-height: 1;
        }

        .stat-label {
          font-size: 0.95rem;
          color: #6b7560;
          margin-bottom: 0.75rem;
          font-weight: 500;
        }

        .stat-change {
          display: inline-block;
          font-size: 0.85rem;
          color: #8b956d;
          background: rgba(139, 149, 109, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-weight: 600;
        }

        .activity-section {
          background: linear-gradient(135deg, #ffffff 0%, #f9f7f4 100%);
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(74, 82, 64, 0.08);
          opacity: 0;
          animation: fadeIn 0.6s ease 0.4s forwards;
        }

        .activity-header {
          font-size: 1.5rem;
          color: #4a5240;
          margin-bottom: 1.5rem;
          font-weight: 600;
          padding-bottom: 1rem;
          border-bottom: 2px solid #e8e4d9;
        }

        .activity-list {
          list-style: none;
        }

        .activity-item {
          padding: 1.25rem;
          border-left: 3px solid #e8e4d9;
          margin-bottom: 0.75rem;
          background: #fdfcfa;
          border-radius: 8px;
          transition: all 0.3s ease;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .activity-item:hover {
          border-left-color: #8b956d;
          background: #f9f7f4;
          transform: translateX(8px);
          box-shadow: 0 2px 8px rgba(74, 82, 64, 0.08);
        }

        .activity-content {
          flex: 1;
        }

        .activity-action {
          font-size: 1rem;
          color: #4a5240;
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        .activity-time {
          font-size: 0.85rem;
          color: #6b7560;
        }

        .activity-badge {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #8b956d;
          opacity: 0.6;
        }

        .activity-item:hover .activity-badge {
          opacity: 1;
          transform: scale(1.3);
          transition: all 0.3s ease;
        }

        @keyframes fadeInDown {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }

        @media (max-width: 768px) {
          .overview-container {
            padding: 1.5rem;
          }

          .welcome-header h1 {
            font-size: 2rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .stat-card {
            padding: 1.5rem;
          }

          .activity-section {
            padding: 1.5rem;
          }

          .activity-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
        }

        @media (max-width: 480px) {
          .welcome-header h1 {
            font-size: 1.75rem;
          }

          .stat-value {
            font-size: 2rem;
          }
        }
      `}</style>

      <div className="welcome-header">
        <h1>Welcome Back, User!</h1>
        <p>Here's what's happening with your projects today</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <span className="stat-change">{stat.change}</span>
          </div>
        ))}
      </div>

      <div className="activity-section">
        <h2 className="activity-header">Recent Activity</h2>
        <ul className="activity-list">
          {activities.map((activity, index) => (
            <li key={index} className="activity-item">
              <div className="activity-content">
                <div className="activity-action">{activity.action}</div>
                <div className="activity-time">{activity.time}</div>
              </div>
              <div className="activity-badge"></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}