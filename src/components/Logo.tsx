import React from 'react';

export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      role="img"
      aria-label="Logótipo Oficial da Akademic TV - Agência Digital"
    >
      {/* Mortarboard / Graduation Cap */}
      <path 
        d="M50 15L15 35L50 55L85 35L50 15Z" 
        fill="#0056b3" 
      />
      <path 
        d="M25 40V60C25 60 35 70 50 70C65 70 75 60 75 60V40" 
        stroke="#0056b3" 
        strokeWidth="4" 
        strokeLinecap="round"
      />
      <path 
        d="M85 35V55" 
        stroke="#0056b3" 
        strokeWidth="3" 
        strokeLinecap="round"
      />
      <circle cx="85" cy="58" r="3" fill="#0056b3" />

      {/* Microphone Icon (Conceptualized based on the O-shape) */}
      <rect 
        x="38" 
        y="35" 
        width="24" 
        height="35" 
        rx="12" 
        stroke="#f27d26" 
        strokeWidth="6" 
      />
      <path 
        d="M50 70V85M40 85H60" 
        stroke="#f27d26" 
        strokeWidth="6" 
        strokeLinecap="round"
      />
    </svg>
  );
}
