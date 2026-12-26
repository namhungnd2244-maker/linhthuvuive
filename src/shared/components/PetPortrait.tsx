interface PetPortraitProps {
  emoji: string;
  name: string;
  className?: string;
  petId?: string;
}

export function PetPortrait({ emoji, name, className = '', petId }: PetPortraitProps) {
  const personalityClass = petId ? `pet-portrait-${petId}` : '';

  return (
    <div className={`pet-portrait ${personalityClass} ${className}`.trim()} role="img" aria-label={name}>
      <span className="pet-portrait-creature" aria-hidden="true">{emoji}</span>
      <i className="pet-portrait-sparkle sparkle-a" aria-hidden="true">✦</i>
      <i className="pet-portrait-sparkle sparkle-b" aria-hidden="true">✧</i>
      {petId === 'silver-wolf' && <i className="portrait-signature" aria-hidden="true">☾</i>}
      {petId === 'cloud-fox' && <i className="portrait-signature" aria-hidden="true">〰</i>}
      {petId === 'little-nghe' && <i className="portrait-signature" aria-hidden="true">❖</i>}
    </div>
  );
}
