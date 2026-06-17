import React, { useState, useEffect, useRef } from 'react';
import CounterDisplay from './components/CounterDisplay';
import CounterControls from './components/CounterControls';
import SettingsPanel from './components/SettingsPanel';
import HistoryLog from './components/HistoryLog';
import NotificationBanner from './components/NotificationBanner';

function App() {
  // App States
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [warningLimit, setWarningLimit] = useState(10);
  const [history, setHistory] = useState([]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoPlayInterval, setAutoPlayInterval] = useState(500);
  const [autoPlayDirection, setAutoPlayDirection] = useState('up');
  const [animationClass, setAnimationClass] = useState('');

  // Refs for tracking transitions and timeout clearing
  const prevCountRef = useRef(0);
  const animTimeoutRef = useRef(null);
  const autoPlayTimerRef = useRef(null);

  // Trigger animation helper
  const triggerAnimation = (className) => {
    setAnimationClass(className);
    if (animTimeoutRef.current) {
      clearTimeout(animTimeoutRef.current);
    }
    animTimeoutRef.current = setTimeout(() => {
      setAnimationClass('');
    }, 200);
  };

  // Action handlers
  const handleIncrement = () => {
    triggerAnimation('incrementing');
    setCount((prev) => prev + step);
  };

  const handleDecrement = () => {
    if (count === 0) return;
    triggerAnimation('decrementing');
    setCount((prev) => Math.max(0, prev - step));
  };

  const handleReset = () => {
    if (count === 0) return;
    triggerAnimation('resetting');
    setCount(0);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  // Effect: Sync history logs whenever count updates
  useEffect(() => {
    const prev = prevCountRef.current;
    if (count !== prev) {
      const diff = count - prev;
      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      if (count === 0 && prev !== 0) {
        // Reset action
        setHistory((h) => [
          {
            id: Date.now().toString(),
            type: 'reset',
            msg: `Counter reset from ${prev} to 0`,
            time: timestamp,
          },
          ...h,
        ]);
      } else if (diff > 0) {
        // Increment action
        setHistory((h) => {
          const logs = [
            {
              id: Date.now().toString(),
              type: 'inc',
              msg: `Added +${diff} (Value: ${count})`,
              time: timestamp,
            },
          ];
          // Limit exceeded warning item
          if (count > warningLimit && prev <= warningLimit) {
            logs.unshift({
              id: (Date.now() + 1).toString(),
              type: 'limit',
              msg: `Exceeded warning limit of ${warningLimit}!`,
              time: timestamp,
            });
          }
          return [...logs, ...h];
        });
      } else if (diff < 0) {
        // Decrement action
        setHistory((h) => [
          {
            id: Date.now().toString(),
            type: 'dec',
            msg: `Subtracted -${Math.abs(diff)} (Value: ${count})`,
            time: timestamp,
          },
          ...h,
        ]);
      }
    }
    prevCountRef.current = count;
  }, [count, warningLimit]);

  // Effect: Handle Auto-Play clicker interval
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayTimerRef.current = setInterval(() => {
        if (autoPlayDirection === 'up') {
          triggerAnimation('incrementing');
          setCount((prev) => prev + step);
        } else {
          setCount((prev) => {
            if (prev === 0) {
              setIsAutoPlaying(false); // Stop autoplay when hitting 0 decrements
              return 0;
            }
            triggerAnimation('decrementing');
            return Math.max(0, prev - step);
          });
        }
      }, autoPlayInterval);
    } else {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    }

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [isAutoPlaying, autoPlayInterval, autoPlayDirection, step]);

  // Effect: Keyboard Shortcuts listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger keyboard shortcuts when user is entering inputs
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.isContentEditable)
      ) {
        return;
      }

      switch (e.key) {
        case ' ':
        case 'ArrowUp':
          e.preventDefault(); // Stop space page-scroll
          handleIncrement();
          break;
        case 'ArrowDown':
          e.preventDefault();
          handleDecrement();
          break;
        case 'r':
        case 'R':
          handleReset();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [count, step]);

  // Clean timeout refs on unmount
  useEffect(() => {
    return () => {
      if (animTimeoutRef.current) clearTimeout(animTimeoutRef.current);
    };
  }, []);

  return (
    <main className="glass-container">
      {/* Left Column: Primary Dashboard */}
      <div className="main-panel">
        <header className="app-header">
          <h1 className="app-title">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
              <path d="M14 2H10v4h4V2zM4 9h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9zM12 6v3M8 14h8M12 11v6"></path>
            </svg>
            CyberCounter
          </h1>
          <p className="app-subtitle">A premium, interactive state dashboard</p>
        </header>

        {/* Dynamic Display */}
        <CounterDisplay 
          count={count} 
          animationClass={animationClass} 
          warningLimit={warningLimit} 
        />

        {/* Warning Exceeded Banner */}
        <NotificationBanner 
          count={count} 
          warningLimit={warningLimit} 
        />

        {/* Active Controls */}
        <CounterControls
          count={count}
          step={step}
          setStep={setStep}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onReset={handleReset}
        />
      </div>

      {/* Right Column: Configuration & Logs */}
      <div className="side-panel">
        {/* Settings Widget */}
        <SettingsPanel
          warningLimit={warningLimit}
          setWarningLimit={setWarningLimit}
          isAutoPlaying={isAutoPlaying}
          setIsAutoPlaying={setIsAutoPlaying}
          autoPlayInterval={autoPlayInterval}
          setAutoPlayInterval={setAutoPlayInterval}
          autoPlayDirection={autoPlayDirection}
          setAutoPlayDirection={setAutoPlayDirection}
        />

        {/* Audit Log / Event Tracker */}
        <HistoryLog 
          history={history} 
          onClearHistory={handleClearHistory} 
        />

        {/* Keyboard shortcut legend */}
        <div className="keyboard-tips">
          <div className="kbd-tip">
            <kbd>Space</kbd> / <kbd>↑</kbd> Add
          </div>
          <div className="kbd-tip">
            <kbd>↓</kbd> Subtract
          </div>
          <div className="kbd-tip">
            <kbd>R</kbd> Reset
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
