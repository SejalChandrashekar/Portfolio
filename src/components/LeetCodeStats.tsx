import React from "react";
import "./styles/LeetCodeStats.css";

const LeetCodeStats: React.FC = () => {
  return (
    <div className="leetcode-section" id="leetcode">
      <h2 className="leetcode-title">
        Coding <span>Stats</span>
      </h2>
      <div className="leetcode-content">
        <div className="leetcode-stats-grid">
          <div className="leetcode-stat-card">
            <h3 className="leetcode-stat-num">457+</h3>
            <p className="leetcode-stat-label">Problems Solved</p>
          </div>
          <div className="leetcode-stat-card">
            <h3 className="leetcode-stat-num">365 Days</h3>
            <p className="leetcode-stat-label">Max Active Badge</p>
          </div>
          <div className="leetcode-stat-card">
            <h3 className="leetcode-stat-num">930+</h3>
            <p className="leetcode-stat-label">Submissions in 2025</p>
          </div>
          <div className="leetcode-stat-card">
            <h3 className="leetcode-stat-num">Top 8%</h3>
            <p className="leetcode-stat-label">Global Contest Rating</p>
          </div>
        </div>
        <div className="leetcode-image-container">
          <img 
            src="/images/leetcode.png" 
            alt="LeetCode Activity Grid" 
            className="leetcode-img" 
          />
        </div>
      </div>
    </div>
  );
};

export default LeetCodeStats;
