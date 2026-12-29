import { useState } from 'react';
import { Layers } from 'lucide-react';

interface StudyImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function StudyImage({ src, alt, className = 'w-full h-full object-cover' }: StudyImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-burgundy-deepest via-dark-surface-container to-obsidian flex flex-col items-center justify-center gap-3 p-6 text-center">
        <Layers className="w-8 h-8 text-cream/60" aria-hidden="true" />
        <span className="font-label text-xs text-cream/80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
