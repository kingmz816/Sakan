export default function VerifiedBadge() {
  return (
    <span className="verified-badge">
      <svg viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 1l2.2 1.6 2.7-.3 1 2.5 2.4 1.2-.5 2.7 1.2 2.4-1.9 2 .3 2.7-2.6.9-1.4 2.3-2.7-.6L10 19.5l-1.3-1.6-2.7.6-1.4-2.3-2.6-.9.3-2.7-1.9-2 1.2-2.4-.5-2.7 2.4-1.2 1-2.5 2.7.3z" opacity="0.001"/>
        <path fillRule="evenodd" d="M10 2l1.9 1.4 2.3-.3.9 2.1 2.1 1-.4 2.3 1 2.1-1.6 1.7.3 2.3-2.2.8-1.2 2-2.3-.5L10 17.5l-1.1-1.7-2.3.5-1.2-2-2.2-.8.3-2.3-1.6-1.7 1-2.1-.4-2.3 2.1-1 .9-2.1L8 3.4 10 2zm2.7 6.3a.75.75 0 00-1.06-1.06L9 9.88l-1.15-1.15a.75.75 0 10-1.06 1.06l1.68 1.68a.75.75 0 001.06 0l3.14-3.14z" clipRule="evenodd"/>
      </svg>
      Verified
    </span>
  );
}

export { VerifiedBadge };
