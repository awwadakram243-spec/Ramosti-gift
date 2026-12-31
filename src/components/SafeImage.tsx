import { useState } from 'react';
import { Heart } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#241B1E] via-[#1B1417] to-[#2B1D22] p-6 text-center text-[#E3B08E] ${className}`}
      >
        <Heart className="h-7 w-7 opacity-70" strokeWidth={1.5} />
        {fallbackTitle ? (
          <span className="font-serif text-lg text-[#F6EFE6]">{fallbackTitle}</span>
        ) : null}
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
