import React, { useState } from 'react';
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeLink, setActiveLink] = useState('Overview');

  const menuItems = [
    { name: 'Overview', icon: '🏠' },
    { name: 'Projects', icon: '💼' },
    { name: 'Profile', icon: '👤' }
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .sidebar {
          position: fixed;
          top: 60px;
          left: 0;
          height: 100vh;
          width: 288px;
          background: linear-gradient(to bottom, #fafaf9, #fffbeb, #f5f5f4);
          border-right: 1px solid #e7e5e4;
          box-shadow: 2px 0 16px rgba(87, 83, 78, 0.08);
          transition: width 0.5s ease-in-out;
          z-index: 50;
          font-family: 'Inter', sans-serif;
        }

        .sidebar.collapsed {
          width: 80px;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px;
          border-bottom: 1px solid rgba(231, 229, 228, 0.7);
          position: relative;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 12px;
          animation: fadeIn 0.4s ease-out;
        }

        .logo-icon,
        .logo-icon-collapsed {
          width: 40px;
          height: 40px;
          background: linear-gradient(to bottom right, #059669, #047857);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          box-shadow: 0 4px 14px rgba(5, 150, 105, 0.3);
        }

        .logo-text h1 {
          font-size: 18px;
          font-weight: 700;
          color: #292524;
          font-family: 'Playfair Display', serif;
          margin: 0;
        }

        .logo-text p {
          font-size: 10px;
          color: #78716c;
          letter-spacing: 2px;
          margin: 0;
        }

        .toggle-btn {
          background: white;
          border: 1px solid #e7e5e4;
          color: #57534e;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          font-size: 14px;
        }

        .toggle-btn:hover {
          background: #fafaf9;
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .collapsed .toggle-btn {
          position: absolute;
          right: -12px;
          top: 24px;
        }

        .sidebar-nav {
          padding: 24px 16px;
          flex: 1;
        }

        .sidebar-nav ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 16px;
          border-radius: 12px;
          background: transparent;
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          font-size: 15px;
          font-weight: 500;
          color: #57534e;
        }

        .nav-item:hover {
          background: rgba(120, 113, 108, 0.1);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .nav-item.active {
          background: linear-gradient(to right, #ecfdf5, #f0fdf4);
          color: #065f46;
          box-shadow: 0 2px 12px rgba(5, 150, 105, 0.12);
        }

        .nav-item.collapsed {
          justify-content: center;
          padding: 14px;
        }

        .active-indicator {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 40px;
          background: linear-gradient(to bottom, #059669, #047857);
          border-radius: 0 4px 4px 0;
          box-shadow: 2px 0 10px rgba(5, 150, 105, 0.5);
          animation: slideIn 0.3s ease-out;
        }

        .nav-icon {
          font-size: 22px;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }

        .nav-item:hover .nav-icon {
          transform: scale(1.1);
        }

        .nav-item.active .nav-icon {
          transform: scale(1.1);
          filter: drop-shadow(0 2px 4px rgba(5, 150, 105, 0.3));
        }

        .nav-text {
          animation: fadeIn 0.4s ease-out;
        }

        .sidebar-footer {
          padding: 16px;
          border-top: 1px solid rgba(231, 229, 228, 0.7);
        }

        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 16px;
          border-radius: 12px;
          background: rgba(245, 245, 244, 0.5);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 15px;
          font-weight: 500;
          color: #57534e;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }

        .logout-btn:hover {
          background: linear-gradient(to right, #fef2f2, #fff7ed);
          color: #dc2626;
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.1);
        }

        .logout-btn.collapsed {
          justify-content: center;
          padding: 14px;
        }

        .logout-icon {
          font-size: 22px;
          transition: all 0.3s ease;
        }

        .logout-btn:hover .logout-icon {
          transform: scale(1.1) rotate(12deg);
        }

        .logout-text {
          animation: fadeIn 0.4s ease-out;
        }

        .sidebar-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(to right, transparent, rgba(52, 211, 153, 0.6), transparent);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideIn {
          from {
            height: 0;
            opacity: 0;
          }
          to {
            height: 40px;
            opacity: 1;
          }
        }
      `}</style>

      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        {/* Header Section */}
        <div className="sidebar-header">
          {!isCollapsed && (
            <div className="logo-section">
              <div className="logo-icon">🍃</div>
              <div className="logo-text">
                <h1>EcoTask</h1>
                <p>Dashboard</p>
              </div>
            </div>
          )}
          
          {isCollapsed && (
            <div className="logo-icon-collapsed">🍃</div>
          )}

          <button 
            className="toggle-btn"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? '☰' : '✕'}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          <ul>
            {menuItems.map((item) => {
              const isActive = activeLink === item.name;
              
              return (
                <li key={item.name}>
                  <Link
  to={item.name === "Overview" ? "/" : `/${item.name.toLowerCase()}`}
  onClick={() => setActiveLink(item.name)}
  className={`nav-item ${isActive ? 'active' : ''} ${isCollapsed ? 'collapsed' : ''}`}
>
  {isActive && !isCollapsed && <div className="active-indicator" />}
  <span className="nav-icon">{item.icon}</span>
  {!isCollapsed && (
    <span className="nav-text">{item.name}</span>
  )}
</Link>

                </li>
              );
            })}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="sidebar-footer">
          <button className={`logout-btn ${isCollapsed ? 'collapsed' : ''}`}>
            <span className="logout-icon">🚪</span>
            {!isCollapsed && <span className="logout-text">Logout</span>}
          </button>
        </div>

        <div className="sidebar-accent" />
      </aside>
    </>
  );
}