const TiaraIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 50" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 40 L20 15 L35 30 L50 5 L65 30 L80 15 L90 40 Z" strokeLinejoin="round" />
    <circle cx="20" cy="15" r="2" fill="currentColor" />
    <circle cx="50" cy="5" r="2" fill="currentColor" />
    <circle cx="80" cy="15" r="2" fill="currentColor" />
    <path d="M5 40 Q50 50 95 40" strokeLinecap="round" />
  </svg>
)

export default TiaraIcon