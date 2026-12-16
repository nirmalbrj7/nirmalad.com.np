import { Figure, Gallery } from '@nirmal/design-system-react';
import { imageSrc, type Photo } from '@/data/media';
import { creditText, photoToItem, useLightbox } from './lightboxContext';

interface PhotoGalleryProps {
    photos: Photo[];
    /** 'grid' tiles evenly; 'strip' scrolls sideways */
    layout?: 'grid' | 'strip';
    /** Narrowest tile in the grid */
    min?: string;
    /** Names a strip for screen readers */
    label?: string;
    /** Fit diagrams and renders inside the tile instead of cropping them */
    contain?: boolean;
    className?: string;
}

/** Photos as design-system Figures in a Gallery; each opens the site Lightbox. */
export default function PhotoGallery({ photos, layout = 'grid', min, label = 'Photos', contain, className }: PhotoGalleryProps) {
    const { open } = useLightbox();
    const items = photos.map(photoToItem);

    return (
        <Gallery strip={layout === 'strip'} label={label} min={min} className={className}>
            {photos.map((p, i) => (
                <Figure
                    key={p.id}
                    src={imageSrc(p.id, true)}
                    alt={p.alt}
                    ratio="4 / 3"
                    className={contain || p.contain ? 'site-figure--contain' : undefined}
                    onZoom={() => open(items, i)}
                    caption={
                        <>
                            {(p.place || p.year) && <strong className="block">{[p.place, p.year].filter(Boolean).join(', ')}</strong>}
                            {p.caption}
                        </>
                    }
                    credit={<a href={p.credit.source} target="_blank" rel="noopener noreferrer">{creditText(p)}<span className="nds-visually-hidden"> (opens in a new tab)</span></a>}
                />
            ))}
        </Gallery>
    );
}
