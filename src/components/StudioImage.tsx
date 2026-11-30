import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3ECE2] via-[#EAE0D5] to-[#DFD1C0] text-[#645044] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#9A773E] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-lg font-medium text-[#3B2B22]">
          {title || 'Studio de Beleza'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
