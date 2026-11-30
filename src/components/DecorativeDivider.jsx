import '././DecorativeDivider/DecorativeDivider.css';
export default function DecorativeDivider({ light = false, className = '' }) {
  return (
    <div
      className={`ornament-divider ${light ? 'ornament-divider--light' : ''} ${className}`}
      aria-hidden="true"
    >
      <span />
      <svg viewBox="0 0 64 18" role="presentation">
        <path d="M2 9h17c5 0 7-6 13-6s8 6 13 6h17M19 9c4 0 7 5 13 5s9-5 13-5" />
        <path d="M32 2c-3 3-3 7 0 10 3-3 3-7 0-10Z" />
      </svg>
      <span />
    </div>
  );
}
