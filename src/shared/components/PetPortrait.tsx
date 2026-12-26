interface PetPortraitProps {
  emoji: string;
  name: string;
  className?: string;
}

export function PetPortrait({ emoji, name, className = '' }: PetPortraitProps) {
  return (
    <div className={`pet-portrait ${className}`} role="img" aria-label={name}>
      <span aria-hidden="true">{emoji}</span>
      <i className="pet-portrait-sparkle sparkle-a" aria-hidden="true">✦</i>
      <i className="pet-portrait-sparkle sparkle-b" aria-hidden="true">✧</i>
    </div>
  );
}
