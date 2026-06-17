import React from 'react';

/**
 * SettingsPanel component
 * Controls settings for warning limits and auto-play clicker behavior.
 * 
 * @param {Object} props
 * @param {number} props.warningLimit - Maximum threshold before warning shows
 * @param {Function} props.setWarningLimit - Set the warning threshold limit
 * @param {boolean} props.isAutoPlaying - State of the auto-play timer
 * @param {Function} props.setIsAutoPlaying - Toggle function for auto-play
 * @param {number} props.autoPlayInterval - Interval speed in milliseconds
 * @param {Function} props.setAutoPlayInterval - Setter for interval speed
 * @param {string} props.autoPlayDirection - 'up' or 'down' direction of autoplay
 * @param {Function} props.setAutoPlayDirection - Setter for autoplay direction
 */
const SettingsPanel = ({
  warningLimit,
  setWarningLimit,
  isAutoPlaying,
  setIsAutoPlaying,
  autoPlayInterval,
  setAutoPlayInterval,
  autoPlayDirection,
  setAutoPlayDirection
}) => {
  const handleLimitChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 1) {
      setWarningLimit(val);
    } else if (e.target.value === '') {
      // Allow empty value temporarily during typing, but clamp to 1 later or handle gracefully
      setWarningLimit('');
    }
  };

  const handleLimitBlur = () => {
    if (warningLimit === '' || warningLimit < 1) {
      setWarningLimit(10); // Fallback to safe default
    }
  };

  return (
    <div className="panel-section">
      <h3 className="panel-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
        Configuration
      </h3>

      <div className="settings-group">
        {/* Warning Limit Configuration */}
        <div className="setting-row">
          <label htmlFor="input-warning-limit" className="setting-label">
            Warning Limit
          </label>
          <input
            id="input-warning-limit"
            type="number"
            className="input-number"
            value={warningLimit}
            onChange={handleLimitChange}
            onBlur={handleLimitBlur}
            min="1"
            title="Set warning limit trigger value"
          />
        </div>

        {/* Auto-Play Mode Widget */}
        <div className="auto-play-widget">
          <div className="setting-row">
            <span className="setting-label" style={{ fontWeight: 600 }}>
              Auto-Play Clicker
            </span>
            <label className="toggle-switch">
              <input
                id="toggle-autoplay"
                type="checkbox"
                checked={isAutoPlaying}
                onChange={(e) => setIsAutoPlaying(e.target.checked)}
                aria-label="Toggle autoplay clicker"
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          {isAutoPlaying && (
            <>
              {/* Autoplay Direction */}
              <div className="setting-row" style={{ marginTop: '0.25rem' }}>
                <span className="setting-label">Click Mode</span>
                <div className="step-container" style={{ width: 'auto', flex: 'none' }} role="radiogroup" aria-label="Auto-Play Direction">
                  <button
                    type="button"
                    className={`step-btn ${autoPlayDirection === 'up' ? 'active' : ''}`}
                    onClick={() => setAutoPlayDirection('up')}
                    aria-checked={autoPlayDirection === 'up'}
                    role="radio"
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}
                  >
                    Increment
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${autoPlayDirection === 'down' ? 'active' : ''}`}
                    onClick={() => setAutoPlayDirection('down')}
                    aria-checked={autoPlayDirection === 'down'}
                    role="radio"
                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}
                  >
                    Decrement
                  </button>
                </div>
              </div>

              {/* Speed Slider */}
              <div className="slider-container" style={{ marginTop: '0.25rem' }}>
                <div className="setting-row">
                  <span className="setting-label" style={{ fontSize: '0.8rem' }}>Interval Delay</span>
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--primary)' }}>
                    {autoPlayInterval}ms
                  </span>
                </div>
                <input
                  id="input-autoplay-speed"
                  type="range"
                  className="input-range"
                  min="100"
                  max="2000"
                  step="100"
                  value={autoPlayInterval}
                  onChange={(e) => setAutoPlayInterval(parseInt(e.target.value, 10))}
                  title="Adjust automated interval delay speed"
                />
                <div className="slider-labels">
                  <span>Fast (100ms)</span>
                  <span>Slow (2000ms)</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
