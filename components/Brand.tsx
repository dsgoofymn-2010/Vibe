export default function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <a className="brand" href="#home" onClick={onNavigate} aria-label="The Vibe Restobar home">
      <svg viewBox="0 0 42 50" width="35" height="42" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M3 46V24a18 18 0 0 1 36 0v22M8 46V24a13 13 0 0 1 26 0v22M13 46V24a8 8 0 0 1 16 0v22M18 46V24a3 3 0 0 1 6 0v22" />
      </svg>
      <span>THE VIBE<small>RESTOBAR</small></span>
    </a>
  );
}
