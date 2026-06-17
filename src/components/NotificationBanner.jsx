import React from 'react';

/**
 * NotificationBanner component
 * Rendered conditionally when the counter exceeds the warning limit threshold.
 * 
 * @param {Object} props
 * @param {number} props.count - Current counter value
 * @param {number} props.warningLimit - Maximum threshold allowed
 */
const NotificationBanner = ({ count, warningLimit }) => {
  if (count <= warningLimit) return null;

  return (
    <div className="warning-banner" id="warning-limit-banner" role="alert">
      <div className="warning-icon">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          <line x1="12" y1="9" x2="12" y2="13"></line>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      </div>
      <div className="warning-details">
        <span className="warning-title">Limit Exceeded</span>
        <span className="warning-desc">
          Counter value ({count}) exceeds warning limit of {warningLimit}.
        </span>
      </div>
    </div>
  );
};

export default NotificationBanner;
