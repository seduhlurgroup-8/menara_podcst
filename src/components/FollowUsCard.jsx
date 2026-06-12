import React from 'react';
import './FollowUsCard.css';
import { Mic2, Instagram, Twitter, Youtube } from 'lucide-react';

const FollowUsCard = () => {
  return (
    <div className="follow-parent">
      <div className="follow-card">
        <div className="follow-logo">
          <span className="circle circle1"></span>
          <span className="circle circle2"></span>
          <span className="circle circle3"></span>
          <span className="circle circle4"></span>
          <span className="circle circle5">
            <Mic2 className="svg text-white" />
          </span>
        </div>
        <div className="follow-glass"></div>
        <div className="follow-content">
          <span className="follow-title">Follow Us</span>
          <span className="follow-text">
            Tetap terhubung dan tangkap sinyal terbaru dari kami di media sosial.
          </span>
        </div>
        <div className="follow-bottom">
          <div className="social-buttons-container">
            <button className="social-button">
              <Instagram className="svg" />
            </button>
            <button className="social-button">
              <Twitter className="svg" />
            </button>
            <button className="social-button">
              <Youtube className="svg" />
            </button>
          </div>
          <div className="view-more">
            <button className="view-more-button">Menara</button>
            <svg
              className="svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FollowUsCard;
