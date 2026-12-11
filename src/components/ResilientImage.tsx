import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export function ResilientImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${aspectClass} ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-600">
            <ImageOff className="h-5 w-5" />
          </div>
          <p className="max-w-xs text-sm font-medium text-slate-700">{alt}</p>
        </div>
      )}
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/50 to-transparent px-4 py-3 text-xs font-medium text-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
