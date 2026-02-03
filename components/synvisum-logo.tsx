export function SynvisumLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(180, 200, 220, 0.9)" />
          <stop offset="50%" stopColor="rgba(140, 160, 180, 0.8)" />
          <stop offset="100%" stopColor="rgba(200, 210, 225, 0.9)" />
        </linearGradient>
        <linearGradient id="innerGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255, 255, 255, 0.3)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer hexagon */}
      <path
        d="M24 4L42 14V34L24 44L6 34V14L24 4Z"
        stroke="url(#logoGradient)"
        strokeWidth="1.5"
        fill="none"
        filter="url(#glow)"
        opacity="0.8"
      />
      
      {/* Inner geometric pattern */}
      <path
        d="M24 10L36 17V31L24 38L12 31V17L24 10Z"
        stroke="url(#logoGradient)"
        strokeWidth="1"
        fill="url(#innerGlow)"
        opacity="0.6"
      />
      
      {/* Center node connections */}
      <path
        d="M24 17L30 21V27L24 31L18 27V21L24 17Z"
        fill="url(#logoGradient)"
        opacity="0.9"
      />
      
      {/* Connecting lines */}
      <line x1="24" y1="10" x2="24" y2="17" stroke="url(#logoGradient)" strokeWidth="0.75" opacity="0.5" />
      <line x1="36" y1="17" x2="30" y2="21" stroke="url(#logoGradient)" strokeWidth="0.75" opacity="0.5" />
      <line x1="36" y1="31" x2="30" y2="27" stroke="url(#logoGradient)" strokeWidth="0.75" opacity="0.5" />
      <line x1="24" y1="38" x2="24" y2="31" stroke="url(#logoGradient)" strokeWidth="0.75" opacity="0.5" />
      <line x1="12" y1="31" x2="18" y2="27" stroke="url(#logoGradient)" strokeWidth="0.75" opacity="0.5" />
      <line x1="12" y1="17" x2="18" y2="21" stroke="url(#logoGradient)" strokeWidth="0.75" opacity="0.5" />
    </svg>
  )
}
