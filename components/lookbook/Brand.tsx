export function Mark() {
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true" focusable="false">
    {[0, 45, 90, 135, 180, 225, 270, 315].map(deg =>
      <path key={deg} transform={`rotate(${deg} 24 24)`} d="M24 22C19 16.5 18.8 10.5 24 3C29.2 10.5 29 16.5 24 22ZM24 16.5V8.5" />)}
    <circle cx="24" cy="24" r="3.1" />
  </svg>;
}
export function Brand() {
  return <a className="brand" href="/" aria-label="THE SAREE BUSINESS, home"><Mark /><span>THE SAREE BUSINESS</span></a>;
}
