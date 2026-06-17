import React from 'react';

/**
 * CounterControls component
 * Handles the increment, decrement, reset actions and step size selectors.
 * 
 * @param {Object} props
 * @param {number} props.count - Current counter value
 * @param {number} props.step - Current count interval step
 * @param {Function} props.setStep - Setter function for step size
 * @param {Function} props.onIncrement - Triggered on increment click
 * @param {Function} props.onDecrement - Triggered on decrement click
 * @param {Function} props.onReset - Triggered on reset click
 */
const CounterControls = ({ count, step, setStep, onIncrement, onDecrement, onReset }) => {
  const steps = [1, 5, 10];

  return (
    <div className="controls-container">
      {/* Primary Actions (+ and -) */}
      <div className="primary-actions">
        <button
          id="btn-decrement"
          className="btn btn-large btn-dec"
          onClick={onDecrement}
          disabled={count === 0}
          title="Decrease counter (Arrow Down)"
          aria-label="Decrease counter"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>

        <button
          id="btn-increment"
          className="btn btn-large btn-inc"
          onClick={onIncrement}
          title="Increase counter (Arrow Up or Space)"
          aria-label="Increase counter"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>

      {/* Secondary Actions (Reset and Step multiplier) */}
      <div className="btn-secondary-actions">
        <button
          id="btn-reset"
          className="btn btn-reset"
          onClick={onReset}
          title="Reset counter to 0 (R)"
          aria-label="Reset counter to zero"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.25rem' }}>
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
          </svg>
          Reset
        </button>

        {/* Step Selector */}
        <div className="step-container" role="group" aria-label="Increment step selector">
          {steps.map((s) => (
            <button
              key={s}
              type="button"
              className={`step-btn ${step === s ? 'active' : ''}`}
              onClick={() => setStep(s)}
              aria-pressed={step === s}
            >
              ±{s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CounterControls;
