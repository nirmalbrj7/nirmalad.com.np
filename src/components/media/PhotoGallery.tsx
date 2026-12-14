import { cn } from '@/lib/utils';
import { imageSrc, type Photo } from '@/data/media';
import { creditText, photoToItem, useLightbox } from './lightboxContext';

interface PhotoGalleryProps {
    photos: Photo[];
    /** 'grid' tiles evenly; 'strip' scrolls horizontally on small screens */
    layout?: 'grid' | 'strip';
    columns?: 2 | 3 | 4;
    tone?: 'light' | 'dark';
    /** Fit diagrams/renders inside the tile instead of cropping them */
    contain?: boolean;
    className?: string;
}

const colClass = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'grid-cols-2 lg:grid-cols-4' };

export default function PhotoGallery({ photos, layout = 'grid', columns = 3, tone = 'light', contain, className }: PhotoGalleryProps) {
    const { open } = useLightbox();
    const dark = tone === 'dark';
    const items = photos.map(photoToItem);

    return (
        <div
            className={cn(
                layout === 'strip'
                    ? 'flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:overflow-visible'
                    : 'grid gap-4',
                colClass[columns],
                className,
            )}
        >
            {photos.map((p, i) => (
                <figure
                    key={p.id}
                    className={cn('group', layout === 'strip' && 'shrink-0 w-[78%] sm:w-auto snap-start')}
                >
                    <button
                        type="button"
                        onClick={() => open(items, i)}
                        className={cn(
                            'relative block w-full aspect-[4/3] rounded-sm overflow-hidden cursor-zoom-in ring-1 transition',
                            dark ? 'ring-white/10 hover:ring-white/60 bg-white/5' : 'ring-rule hover:ring-charcoal-400 bg-sand-100',
                            (contain || p.contain) && 'bg-white',
                        )}
                        aria-label={`Enlarge: ${p.alt}`}
                    >
                        <img
                            src={imageSrc(p.id, true)}
                            alt={p.alt}
                            loading="lazy"
                            className={cn(
                                'absolute inset-0 w-full h-full',
                                contain || p.contain ? 'object-contain p-3' : 'object-cover',
                            )}
                        />
                    </button>
                    <figcaption className={cn('mt-2 text-sm leading-snug', dark ? 'text-white/75' : 'text-charcoal-600')}>
                        {(p.place || p.year) && (
                            <span className={cn('block font-semibold', dark ? 'text-white' : 'text-ink')}>
                                {[p.place, p.year].filter(Boolean).join(', ')}
                            </span>
                        )}
                        {p.caption}
                        <span className={cn('block mt-1 text-xs', dark ? 'text-white/55' : 'text-charcoal-500')}>
                            <a href={p.credit.source} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                {creditText(p)}
                            </a>
                        </span>
                    </figcaption>
                </figure>
            ))}
        </div>
    );
}
