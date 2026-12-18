import Image from 'next/image';
import { photos } from '@/lib/photos';

/**
 * A photograph with its caption and credit.
 *
 * Looks the photo up by `id` in src/lib/photos.ts. Until a photo has been added
 * there, it renders nothing, so no page ever shows an empty frame. `caption` says
 * what the photograph shows.
 */
export function FieldPhoto({
  id,
  caption,
  priority = false,
  className = '',
}: {
  id: string;
  caption: string;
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

  // No photograph yet: show nothing, rather than an empty box that looks like an error.
  return null;
}
