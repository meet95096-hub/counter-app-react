import React from 'react';

/**
 * HistoryLog component
 * Displays a list of recent counter updates and threshold warnings with timestamps.
 * 
 * @param {Object} props
 * @param {Array} props.history - List of history items [{id, type, msg, time}]
 * @param {Function} props.onClearHistory - Callback to purge history list
 */
const HistoryLog = ({ history, onClearHistory }) => {
  return (
    <div className="panel-section history-container">
      <div className="setting-row" style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem', marginBottom: '0.25rem' }}>
        <h3 className="panel-title" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          Activity Log
        </h3>
        {history.length > 0 && (
          <button
            id="btn-clear-history"
            onClick={onClearHistory}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.target.style.color = 'var(--warning)')}
            onMouseLeave={(e) => (e.target.style.color = 'var(--text-muted)')}
            aria-label="Clear activity logs"
          >
            Clear Log
          </button>
        )}
      </div>

      <div className="history-list" id="history-items-list">
        {history.length === 0 ? (
          <div className="history-empty">No activity recorded yet</div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className={`history-item log-${item.type}`}
            >
              <span className="history-msg">{item.msg}</span>
              <span className="history-time">{item.time}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryLog;
