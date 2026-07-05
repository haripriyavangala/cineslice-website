import React, { useState, useEffect } from 'react';

export default function AnimatedCounter({ target, duration = 1500 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    
    // Extract numbers if string contains '+' or '%' characters
    const targetNumber = parseInt(target.toString().replace(/[^0-9]/g, ''), 10);
    const suffix = target.toString().replace(/[0-9]/g, '');

    if (isNaN(targetNumber)) {
      setCount(target);
      return;
    }

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function to slow down smoothly at the end
      const easeOutQuad = progress * (2 - progress);
      
      setCount(Math.floor(easeOutQuad * targetNumber));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [target, duration]);

  // Re-attach the suffix (+ or %) onto the rolling animated number
  const originalSuffix = target.toString().replace(/[0-9]/g, '');
  return <span>{count}{originalSuffix}</span>;
}