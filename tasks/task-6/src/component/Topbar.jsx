import React, { useState } from 'react';

export default function Topbar() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .topbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          background: linear-gradient(to right, #fafaf9, #fffbeb, #fafaf9);
          border-bottom: 1px solid #e7e5e4;
          box-shadow: 0 2px 16px rgba(87, 83, 78, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          z-index: 100;
          animation: fadeInDown 0.5s ease-out;
        }

        .topbar-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .topbar-logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #059669, #047857);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 4px 12px rgba(5, 150, 105, 0.25);
        }

        .logo-text {
          font-size: 20px;
          font-weight: 600;
          color: #292524;
          font-family: 'Playfair Display', serif;
        }

        .topbar-center {
          flex: 1;
          max-width: 500px;
          margin: 0 32px;
        }

        .search-container {
          position: relative;
          width: 100%;
        }

        .search-input {
          width: 100%;
          padding: 12px 16px 12px 44px;
          border: 2px solid #e7e5e4;
          border-radius: 12px;
          background: white;
          font-size: 14px;
          color: #57534e;
          transition: all 0.3s ease;
          outline: none;
        }

        .search-input:focus {
          border-color: #059669;
          box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1);
          transform: scale(1.02);
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 18px;
          color: #78716c;
          transition: all 0.3s ease;
        }

        .search-input:focus + .search-icon {
          color: #059669;
          transform: translateY(-50%) scale(1.1);
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .icon-button {
          width: 40px;
          height: 40px;
          border: none;
          background: rgba(245, 245, 244, 0.6);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 20px;
          position: relative;
        }

        .icon-button:hover {
          background: #ecfdf5;
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(5, 150, 105, 0.15);
        }

        .notification-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 18px;
          height: 18px;
          background: linear-gradient(135deg, #dc2626, #ef4444);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 600;
          color: white;
          border: 2px solid #fafaf9;
          animation: pulse 2s infinite;
        }

        .notification-dropdown {
          position: absolute;
          top: 50px;
          right: 0;
          width: 280px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(87, 83, 78, 0.15);
          border: 1px solid #e7e5e4;
          padding: 12px;
          animation: slideDown 0.3s ease-out;
        }

        .notification-item {
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 8px;
          background: #fafaf9;
          font-size: 13px;
          color: #57534e;
          line-height: 1.5;
        }

        .profile-avatar {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #8b7355, #a69075);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .profile-avatar:hover {
          transform: scale(1.1);
          border-color: #059669;
          box-shadow: 0 4px 16px rgba(5, 150, 105, 0.2);
        }

        .theme-toggle {
          position: relative;
          width: 56px;
          height: 28px;
          background: #e7e5e4;
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          padding: 0;
        }

        .theme-toggle.active {
          background: linear-gradient(135deg, #059669, #047857);
        }

        .theme-toggle-slider {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 22px;
          height: 22px;
          background: white;
          border-radius: 50%;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
        }

        .theme-toggle.active .theme-toggle-slider {
          transform: translateX(28px);
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Topbar */}
      <header className="topbar">
        {/* Left Section */}
        <div className="topbar-left">
          <div className="topbar-logo">
            <div className="logo-icon">🍃</div>
            <span className="logo-text">EcoTask Dashboard</span>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="topbar-center">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        {/* Right Section */}
        <div className="topbar-right">
          {/* Notification Bell */}
          <button 
            className="icon-button"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔
            <span className="notification-badge">3</span>
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-item">
                  <strong>New message</strong> from Sarah
                </div>
                <div className="notification-item">
                  <strong>Project updated:</strong> Design review completed
                </div>
                <div className="notification-item">
                  <strong>Reminder:</strong> Team meeting at 3 PM
                </div>
              </div>
            )}
          </button>

          {/* Theme Toggle */}
          <button 
            className={`theme-toggle ${isDarkMode ? 'active' : ''}`}
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            <div className="theme-toggle-slider">
              {isDarkMode ? '🌙' : '☀️'}
            </div>
          </button>

          {/* Profile Avatar */}
          <div className="profile-avatar">👤</div>
        </div>
      </header>
    </>
  );
}
