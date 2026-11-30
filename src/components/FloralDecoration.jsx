import '././FloralDecoration/FloralDecoration.css';
export default function FloralDecoration({ className = '' }) {
  return (
    <svg
      className={`floral-decoration ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 8 }, (_, index) => (
        <ellipse
          key={index}
          cx="60"
          cy="28"
          rx="9"
          ry="22"
          transform={`rotate(${index * 45} 60 60)`}
          fill="currentColor"
          opacity=".72"
        />
      ))}
      <circle cx="60" cy="60" r="11" fill="#C6A15B" />
      <circle cx="60" cy="60" r="4" fill="#F8F2E6" />
    </svg>
  );
}
