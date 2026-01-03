"use client";

import React, { useState, useEffect } from "react";
import WelcomePage from "./WelcomePage";
import ChatWindow from "./ChatWindow";

export default function FloatingChatWidget({ forceOpen, onManualClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      setShowChat(false); 
    }
  }, [forceOpen]);

  const handleClose = () => {
    setIsOpen(false);
    setShowChat(false);
    if (onManualClose) {
      onManualClose(); 
    }
  };

  const handleStartChat = () => {
    setShowChat(true);
  };

  return (
    <>
      {/* WELCOME PAGE OVERLAY */}
      {isOpen && !showChat && (
        <div className="welcome-overlay" role="dialog" aria-modal="true">
          <div className="welcome-card shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <button 
              className="welcome-close hover:scale-110 transition-transform" 
              onClick={handleClose}
              aria-label="Close Support"
            >
              ×
            </button>
            <WelcomePage
              onStart={handleStartChat}
              onClose={handleClose}
            />
          </div>
        </div>
      )}

      {/* ACTUAL CHAT WINDOW - Now with transparent container */}
      {isOpen && showChat && (
        <div className="chat-popup">
          <ChatWindow onClose={handleClose} />
        </div>
      )}

      <style jsx>{`
        .welcome-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .welcome-card {
          position: relative;
          background: white;
          border-radius: 24px;
          width: 90%;
          max-width: 500px;
          overflow: hidden;
          animation: scaleIn 0.3s ease-out;
        }

        .welcome-close {
          position: absolute;
          top: 15px;
          right: 20px;
          font-size: 32px;
          color: white;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 10000;
        }

        /* FIXED: Removed background and shadow to stop the double-box look */
        .chat-popup {
          position: fixed;
          bottom: 24px;
          right: 24px;
          width: 400px;
          height: 600px;
          z-index: 9999;
          background: transparent; /* No more white box */
          display: flex;
          flex-direction: column;
          animation: slideUp 0.3s ease-out;
        }

        @keyframes scaleIn {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}