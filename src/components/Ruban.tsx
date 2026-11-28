// Ruban rouge stylisé (symbole international de la lutte contre le VIH/SIDA)
export function Ruban({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 96" className={className} aria-hidden="true">
      <path d="M32 6c-9 0-15 7-15 16 0 8 5 16 10 24L9 86l10 4 13-28 13 28 10-4-18-40c5-8 10-16 10-24 0-9-6-16-15-16Zm0 10c4 0 6 3 6 6 0 4-3 10-6 15-3-5-6-11-6-15 0-3 2-6 6-6Z" fill="#C8102E" />
      <path d="M26 46 9 86l10 4 11-24" fill="#9E0B23" />
    </svg>
  );
}
