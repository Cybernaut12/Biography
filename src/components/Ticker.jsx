import React, { useState, useEffect } from 'react';
import salam from '../data/salam.json';

const QuoteTicker = () => {
  const quotes = salam.quotes || [];
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    if (!quotes.length) return;
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [quotes]);

  return (
    <div className="quote-gradient overflow-hidden py-4" style={{ marginTop: '0' }}>
  <div className="container">
    <div className="text-center">
      <p 
        className="text-white fs-5 fw-medium fst-italic mb-0 d-flex align-items-center justify-content-center" 
        style={{ minHeight: '3rem', transition: 'all 0.5s ease' }}
      >
        {quotes.length ? `"${quotes[currentQuote]}"` : "No quotes available."}
      </p>
    </div>
  </div>
</div>
  );
};

export default QuoteTicker;