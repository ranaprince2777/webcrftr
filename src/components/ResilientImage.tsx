import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackTitle: string;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackTitle,
  eager = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#EFEFEB] p-6 text-center text-[#52524E] ${wrapperClassName}`}
      >
        <ImageOff className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
        <span className="max-w-[22ch] text-sm font-medium text-[#111110]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEFEB] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
