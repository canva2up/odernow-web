// TEMPORARY typeset wordmark + mark. Not the approved OderNow logo.
// Replace with approved assets in /public/assets/brand/ (see docs/ASSETS.md).
export function Mark({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="3.2" />
      <path d="M16 5a11 11 0 0 1 11 11" fill="none" stroke="var(--brass)" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="27" cy="16" r="3.4" fill="var(--brass)" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`wordmark ${className ?? ""}`}>
      <Mark />
      <span className="wordmark-text">Oder<b>Now</b></span>
    </span>
  );
}
