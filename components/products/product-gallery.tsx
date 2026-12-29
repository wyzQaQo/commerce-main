'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProductGalleryProps {
  images: string[];
  alt: string;
  backdrop?: 'white';
}

export function ProductGallery({ images, alt, backdrop }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const isWhite = backdrop === 'white';

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gradient-to-b from-sky-50 via-amber-50/40 to-amber-100/40">
        <Image
          src={images[active]!}
          alt={alt}
          fill
          className={isWhite ? 'object-contain p-4 mix-blend-multiply' : 'object-cover'}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                'relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 bg-gradient-to-b from-sky-50 to-amber-50/40 transition-colors',
                i === active ? 'border-brand-ocean' : 'border-transparent opacity-70 hover:opacity-100'
              )}
            >
              <Image
                src={img}
                alt={`${alt} ${i + 1}`}
                fill
                className={isWhite ? 'object-contain p-1 mix-blend-multiply' : 'object-cover'}
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
