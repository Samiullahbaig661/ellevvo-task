import React, { useState, useEffect } from "react";

export default function Profile() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const userInfo = {
    name: "Sarah Anderson",
    role: "Senior Product Designer",
    bio: "Passionate about creating beautiful and functional designs that make a difference. I believe in the power of simplicity and thoughtful user experiences.",
    email: "sarah.anderson@example.com",
    phone: "+92 300 1234567",
    location: "Karachi, Pakistan",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  };

  return (
    <>
      <style>{`
        .profile-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px 0;
        }

        /* Profile Header Card */
        .profile-header {
          background: linear-gradient(135deg, #ffffff 0%, #fefdfb 100%);
          border: 1px solid rgba(212, 197, 160, 0.3);
          border-radius: 24px;
          padding: 48px;
          text-align: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          margin-bottom: 32px;
        }

        .profile-header.loaded {
          opacity: 1;
          transform: translateY(0);
        }

        .profile-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          background: linear-gradient(90deg, #6b7c59 0%, #8b9474 50%, #a08c6b 100%);
        }

        .avatar-wrapper {
          position: relative;
          width: 140px;
          height: 140px;
          margin: 0 auto 24px;
        }

        .avatar-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6b7c59, #8b9474, #a08c6b);
          animation: rotate 8s linear infinite;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .avatar-container {
          position: relative;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid white;
          box-shadow: 0 8px 24px rgba(107, 124, 89, 0.2);
          transition: transform 0.4s ease;
        }

        .avatar-container:hover {
          transform: scale(1.05);
        }

        .avatar-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .profile-name {
          font-size: 2.2rem;
          font-weight: 700;
          color: #44403c;
          margin: 0 0 8px 0;
          background: linear-gradient(135deg, #57534e 0%, #6b7c59 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .profile-role {
          font-size: 1.1rem;
          color: #6b7c59;
          font-weight: 600;
          margin: 0 0 20px 0;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .profile-bio {
          font-size: 1rem;
          color: #78716c;
          line-height: 1.7;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Cards Grid */
        .profile-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 28px;
          margin-top: 32px;
        }

        .profile-card {
          background: linear-gradient(135deg, #ffffff 0%, #fefdfb 100%);
          border: 1px solid rgba(212, 197, 160, 0.3);
          border-radius: 20px;
          padding: 32px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          transform: translateY(30px);
          position: relative;
          overflow: hidden;
        }

        .profile-card.loaded {
          opacity: 1;
          transform: translateY(0);
        }

        .profile-card:nth-child(1) {
          transition-delay: 0.2s;
        }

        .profile-card:nth-child(2) {
          transition-delay: 0.3s;
        }

        .profile-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(107, 124, 89, 0.12);
          border-color: rgba(107, 124, 89, 0.4);
        }

        .card-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: #44403c;
          margin: 0 0 24px 0;
          padding-bottom: 16px;
          border-bottom: 2px solid rgba(212, 197, 160, 0.2);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .card-icon {
          width: 24px;
          height: 24px;
          color: #6b7c59;
        }

        /* Detail Items */
        .detail-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 16px;
          border-radius: 12px;
          transition: all 0.3s ease;
          margin-bottom: 12px;
        }

        .detail-item:hover {
          background: rgba(212, 197, 160, 0.1);
        }

        .detail-icon {
          width: 20px;
          height: 20px;
          color: #6b7c59;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .detail-content {
          flex: 1;
        }

        .detail-label {
          font-size: 0.8rem;
          color: #78716c;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }

        .detail-value {
          font-size: 1rem;
          color: #44403c;
          font-weight: 500;
        }

        /* Action Buttons */
        .action-buttons {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-top: 8px;
        }

        .action-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 24px;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: none;
          position: relative;
          overflow: hidden;
        }

        .action-button::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .action-button:hover::before {
          opacity: 1;
        }

        .action-button.primary {
          background: linear-gradient(135deg, #6b7c59 0%, #8b9474 100%);
          color: white;
          box-shadow: 0 4px 12px rgba(107, 124, 89, 0.3);
        }

        .action-button.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(107, 124, 89, 0.4);
        }

        .action-button.primary:active {
          transform: translateY(0);
        }

        .action-button.secondary {
          background: linear-gradient(135deg, #fefdfb 0%, #f5f1e8 100%);
          color: #6b7c59;
          border: 1px solid rgba(107, 124, 89, 0.3);
        }

        .action-button.secondary:hover {
          background: linear-gradient(135deg, #f5f1e8 0%, #ede4d3 100%);
          border-color: #6b7c59;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(107, 124, 89, 0.15);
        }

        .button-icon {
          width: 18px;
          height: 18px;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .profile-header {
            padding: 40px 32px;
          }

          .profile-cards-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .profile-container {
            padding: 12px 0;
          }

          .profile-header {
            padding: 32px 24px;
          }

          .profile-name {
            font-size: 1.8rem;
          }

          .profile-role {
            font-size: 1rem;
          }

          .profile-bio {
            font-size: 0.95rem;
          }

          .avatar-wrapper {
            width: 120px;
            height: 120px;
          }

          .avatar-container {
            width: 120px;
            height: 120px;
          }

          .profile-card {
            padding: 24px;
          }

          .card-title {
            font-size: 1.2rem;
          }
        }

        @media (max-width: 480px) {
          .profile-header {
            padding: 28px 20px;
          }

          .profile-name {
            font-size: 1.6rem;
          }

          .avatar-wrapper {
            width: 100px;
            height: 100px;
          }

          .avatar-container {
            width: 100px;
            height: 100px;
          }

          .profile-card {
            padding: 20px;
          }

          .action-button {
            padding: 12px 20px;
            font-size: 0.9rem;
          }
        }
      `}</style>

      <div className="profile-container">
        {/* Profile Header */}
        <div className={`profile-header ${isLoaded ? 'loaded' : ''}`}>
          <div className="avatar-wrapper">
            <div className="avatar-ring"></div>
            <div className="avatar-container">
              <img
                src={userInfo.avatar}
                alt={userInfo.name}
                className="avatar-image"
              />
            </div>
          </div>
          <h1 className="profile-name">{userInfo.name}</h1>
          <p className="profile-role">{userInfo.role}</p>
          <p className="profile-bio">{userInfo.bio}</p>
        </div>

        {/* Profile Cards Grid */}
        <div className="profile-cards-grid">
          {/* Personal Details Card */}
          <div className={`profile-card ${isLoaded ? 'loaded' : ''}`}>
            <h2 className="card-title">
              <svg className="card-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Personal Details
            </h2>

            <div className="detail-item">
              <svg className="detail-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <div className="detail-content">
                <div className="detail-label">Email Address</div>
                <div className="detail-value">{userInfo.email}</div>
              </div>
            </div>

            <div className="detail-item">
              <svg className="detail-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <div className="detail-content">
                <div className="detail-label">Phone Number</div>
                <div className="detail-value">{userInfo.phone}</div>
              </div>
            </div>

            <div className="detail-item">
              <svg className="detail-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div className="detail-content">
                <div className="detail-label">Location</div>
                <div className="detail-value">{userInfo.location}</div>
              </div>
            </div>
          </div>

          {/* Account Settings Card */}
          <div className={`profile-card ${isLoaded ? 'loaded' : ''}`}>
            <h2 className="card-title">
              <svg className="card-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Account Settings
            </h2>

            <div className="action-buttons">
              <button className="action-button primary">
                <svg className="button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit Profile
              </button>

              <button className="action-button secondary">
                <svg className="button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
                Change Password
              </button>

              <button className="action-button secondary">
                <svg className="button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Privacy Settings
              </button>

              <button className="action-button secondary">
                <svg className="button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                Notifications
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}