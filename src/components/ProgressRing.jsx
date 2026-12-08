import React from 'react';

export default function ProgressRing({
  percentage = 0,
  size = 96,
  strokeWidth = 8,
  color = '#06b6d4',
  sublabel
}) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="hero-ring-wrap" style={{ width: size, height: size }}>
      <svg className="ring-svg" viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="ring-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="ring-progress"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className="ring-center">
        <span className="ring-pct tabular-nums">{clamped}%</span>
        {sublabel ? <span className="ring-sub">{sublabel}</span> : null}
      </div>
    </div>
  );
}
