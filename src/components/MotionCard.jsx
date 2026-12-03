import React, { useState } from 'react';

/**
 * Reusable 3D Perspective Tilt + Radial Emerald Spotlight Card (Matches original setupCardTilt)
 */
export default function MotionCard({ children, className = '', style = {}, ariaLabel }) {
  const [tiltStyle, setTiltStyle] = useState({});
  const [glowStyle, setGlowStyle] = useState({ opacity: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = (((y - cy) / cy) * -6).toFixed(2);
    const ry = (((x - cx) / cx) * 6).toFixed(2);
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02, 1.02, 1.02)`
    });
    setGlowStyle({
      opacity: 1,
      background: `radial-gradient(400px circle at ${x}px ${y}px, rgba(16, 185, 129, 0.22), transparent 70%)`
    });
  };

  const handleLeave = () => {
    setTiltStyle({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)' });
    setGlowStyle({ opacity: 0 });
  };

  return (
    <div className="card-wrap" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <article className={`motion-card ${className}`} style={{ ...style, ...tiltStyle }} aria-label={ariaLabel}>
        <div className="card-glow" style={glowStyle}></div>
        {children}
      </article>
    </div>
  );
}
