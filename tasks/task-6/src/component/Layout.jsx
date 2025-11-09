import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {
  return (
    <>
      <style>{`
        .layout {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f1e8 0%, #e8dcc4 50%, #d4c5a0 100%);
        }

        /* Sidebar fixed on left */
        .sidebar-container {
          width: 260px;
          background: linear-gradient(to bottom, #fafaf9, #fffbeb);
          border-right: 1px solid #e7e5e4;
          position: fixed;


          top: 0;
          left: 0;
          bottom: 0;
          z-index: 90;
        }

        /* Main area includes Topbar and content */
        .main-area {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          transition: all 0.3s ease;
        }

        .content {
          flex: 1;
          padding: 100px 32px 32px 32px;
        }

        @media (max-width: 768px) {
          
        .sidebar-container {
            position: fixed;
            width: 220px;
            left: -220px;
            transition: all 0.3s ease;
          }

          .sidebar-container.active {
            left: 0;
          }

          .main-area {
            margin-left: 0;
          }

          .content {
            padding: 90px 16px 16px 16px;
          }
        }
      `}</style>

      <div className="layout">
        <div className="sidebar-container">
          <Sidebar />
        </div>

        <div className="main-area">
          <Topbar />
          <div className="content">{children}</div>
        </div>
      </div>
    </>
  );
}
