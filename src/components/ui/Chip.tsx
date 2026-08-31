interface ChipProps {
  label: string;
  className?: string;
}

export function Chip({ label, className = '' }: ChipProps) {
  return (
    <span className={`chip ${className}`}>{label}</span>
  );
}
