import Image from 'next/image';
import { photos } from '@/lib/photos';

/**
 * A photograph with its caption and credit.
 *
 * Looks the photo up by `id` in src/lib/photos.ts. Until a photo has been added
 * there, this shows a plain empty box that says so. `caption` says what the
 * photograph will show.
 */
export function FieldPhoto({
  id,
  caption,
  aspect = '3/2',
  priority = false,
  className = '',
}: {
  id: string;
  caption: string;
  aspect?: string;
  priority?: boolean;
  className?: string;
}) {
  const photo = photos[id];

  if (photo) {
    return (
      <figure className={className}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          priority={priority}
          style={{ width: '100%', height: 'auto' }}
        />
        <figcaption className="meta mt-2">
          {caption} ({photo.credit})
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={className}>
      <div
        className="flex items-center justify-center bg-paper-deep"
        style={{ aspectRatio: aspect }}
        role="img"
        aria-label={`Photo to be added: ${caption}`}
      >
        <span className="meta">Photo to be added</span>
      </div>
      <figcaption className="meta mt-2">{caption}</figcaption>
    </figure>
  );
}
