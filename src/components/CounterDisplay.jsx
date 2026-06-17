import React from 'react';

/**
 * CounterDisplay component
 * Renders the huge glowing counter value with contextual styling and animations.
 * 
 * @param {Object} props
 * @param {number} props.count - Current count value
 * @param {string} props.animationClass - Active animation class ('incrementing', 'decrementing', 'resetting', or '')
 * @param {number} props.warningLimit - Current warning limit threshold
 */
const CounterDisplay = ({ count, animationClass, warningLimit }) => {
  // Determine text glow styling class dynamically
  let stylingClass = 'value-medium';
  if (count === 0) {
    stylingClass = 'value-calm';
  } else if (count > warningLimit) {
    stylingClass = 'value-exceeded';
  } else if (count >= warningLimit * 0.8) {
    stylingClass = 'value-warning-zone';
  }

  return (
    <div className="counter-box" id="counter-display-box">
      <div className="counter-value-container">
        <span 
          id="counter-value-number"
          className={`counter-value ${stylingClass} ${animationClass}`}
        >
          {count}
        </span>
      </div>
      <div className="app-subtitle" style={{ marginTop: '1rem', fontStyle: 'italic' }}>
        {count > warningLimit ? 'Warning Limit Exceeded!' : count >= warningLimit * 0.8 ? 'Approaching Limit' : 'Stable Region'}
      </div>
    </div>
  );
};

export default CounterDisplay;
