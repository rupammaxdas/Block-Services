import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}

export function ResilientImage({ src, alt, className = '', caption }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="relative overflow-hidden bg-[#EBE6DF] border border-stone-200/80">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`block w-full object-cover ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFECE4] to-[#E3DDD1] p-8 text-center text-stone-600 ${className}`}
        >
          <Landmark className="h-8 w-8 text-[#14532D]" strokeWidth={1.5} />
          <p className="max-w-xs text-sm font-medium text-stone-700">{alt}</p>
        </div>
      )}
      {caption && (
        <figcaption className="border-t border-stone-200 bg-[#FBF9F5] px-4 py-2.5 text-xs font-serif italic text-stone-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
