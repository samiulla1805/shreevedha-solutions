export function TCSLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* TATA CONSULTANCY SERVICES text and bold TCS emblem */}
      <text x="0" y="27" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="26" fill="#1b365d" letterSpacing="1">
        TCS
      </text>
      <text x="56" y="18" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="8" fill="#475569" letterSpacing="0.8">
        TATA
      </text>
      <text x="56" y="27" fontFamily="system-ui, sans-serif" fontWeight="600" fontSize="7" fill="#64748b" letterSpacing="0.5">
        CONSULTANCY SERVICES
      </text>
      <circle cx="150" cy="22" r="3" fill="#ea580c" />
    </svg>
  );
}

export function InfosysLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 34" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <text x="2" y="25" fontFamily="'Trebuchet MS', 'Segoe UI', sans-serif" fontWeight="800" fontSize="24" fill="#007cc3" letterSpacing="-0.5">
        Infosys
      </text>
      <circle cx="108" cy="12" r="3" fill="#007cc3" />
    </svg>
  );
}

export function AccentureLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <text x="0" y="23" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="20" fill="#0f172a" letterSpacing="-0.5">
        accenture
      </text>
      {/* Signature Accenture accent bracket above 't' */}
      <path d="M72 6 L77 10 L72 14" stroke="#a100ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function CognizantLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Modern Cognizant circular emblem + wordmark */}
      <circle cx="14" cy="16" r="10" stroke="#0033a0" strokeWidth="3" fill="none" />
      <circle cx="14" cy="16" r="4" fill="#0033a0" />
      <text x="32" y="22" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="19" fill="#0033a0" letterSpacing="-0.3">
        cognizant
      </text>
    </svg>
  );
}

export function WiproLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* 4 dots */}
      <circle cx="8" cy="10" r="3" fill="#e11d48" />
      <circle cx="16" cy="7" r="3" fill="#f59e0b" />
      <circle cx="24" cy="10" r="3" fill="#10b981" />
      <circle cx="16" cy="15" r="3" fill="#0284c7" />
      <text x="34" y="22" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="20" fill="#1e293b" letterSpacing="-0.2">
        wipro
      </text>
    </svg>
  );
}

export function AmazonLogo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <text x="4" y="20" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="19" fill="#0f172a">
        amazon
      </text>
      {/* Amazon smile arrow */}
      <path d="M12 25 Q38 32 64 25" stroke="#ff9900" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M62 23 L67 25 L61 28" fill="#ff9900" />
    </svg>
  );
}
