export default function RetroOverlay({ active }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[80] transition-opacity duration-300 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <div className="crt-scanlines absolute inset-0" />
      <div className="crt-vignette absolute inset-0" />
    </div>
  );
}
