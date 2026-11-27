import '././BotanicalDecoration/BotanicalDecoration.css';
export default function BotanicalDecoration({ className = '' }) {
  return (
    <svg className={`botanical ${className}`} viewBox="0 0 180 220" fill="none" aria-hidden="true">
      <path d="M12 206C42 161 66 113 87 14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M49 147C18 145 8 124 12 105C35 106 52 121 49 147Z" fill="currentColor" opacity=".52" />
      <path d="M61 116C91 109 102 88 95 68C72 75 59 93 61 116Z" fill="currentColor" opacity=".48" />
      <path d="M73 76C46 72 34 52 40 34C61 39 75 55 73 76Z" fill="currentColor" opacity=".42" />
      <path d="M34 176C63 173 78 190 77 209C55 208 39 196 34 176Z" fill="currentColor" opacity=".36" />
      <path d="M87 45C111 31 113 10 101 0C83 12 78 30 87 45Z" fill="currentColor" opacity=".38" />
    </svg>
  )
}
