import { useState } from 'react';

export default function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectClass = '',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E6D3BA] ${aspectClass} ${className}`}
    >
      {/* Blur-up warm latte placeholder */}
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#E6D3BA] transition-opacity duration-500"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#E6D3BA] via-[#EFE3D2] to-[#DEC7A9] animate-pulse" />
        </div>
      )}

      {/* Fallback when image fails to load */}
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#E6D3BA] p-6 text-center text-[#3A261C]/75"
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 48 48"
            fill="none"
            className="mb-3 opacity-50"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="18"
              stroke="#B8693A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="24" cy="24" r="10" stroke="#3A261C" strokeWidth="1.2" />
          </svg>
          <span className="font-serif text-xs tracking-wider uppercase text-[#3A261C]/70">
            Exhale Coffee Co
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-[opacity,transform,filter] duration-700 ease-out will-change-transform ${
            loaded
              ? 'opacity-100 scale-100 blur-0'
              : 'opacity-0 scale-[1.03] blur-sm'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
