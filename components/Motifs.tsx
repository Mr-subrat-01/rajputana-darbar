export function Crest({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="57" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="49" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
      {/* crown */}
      <path
        d="M40 52 L46 38 L53 48 L60 34 L67 48 L74 38 L80 52 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="40" y="52" width="40" height="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="60" cy="34" r="2.2" fill="currentColor" />
      <circle cx="46" cy="38" r="1.6" fill="currentColor" />
      <circle cx="74" cy="38" r="1.6" fill="currentColor" />
      {/* initials */}
      <text
        x="60"
        y="86"
        textAnchor="middle"
        fontSize="22"
        fontFamily="Georgia, serif"
        fill="currentColor"
        letterSpacing="2"
      >
        RD
      </text>
      {/* flourish */}
      <path
        d="M30 96 Q60 106 90 96"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

export function JaaliDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <line x1="0" y1="12" x2="160" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="240" y1="12" x2="400" y2="12" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="12" r="6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="200" cy="12" r="2" fill="currentColor" />
      <path d="M180 12 L188 6 M180 12 L188 18 M220 12 L212 6 M220 12 L212 18" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 2 C 2 30, 10 50, 35 55 C 15 58, 2 70, 2 78"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2 2 C 30 2, 50 10, 55 35 C 58 15, 70 2, 78 2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="2" cy="2" r="3" fill="currentColor" />
    </svg>
  );
}
