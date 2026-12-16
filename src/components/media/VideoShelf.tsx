import { formatLinkDate, posterSrc, type ProjectLink } from '@/data/links';
import { cn } from '@/lib/utils';
import LiteYouTube from './LiteYouTube';

interface VideoShelfProps {
    videos: ProjectLink[];
    className?: string;
}

/** Click-to-play videos, each with a caption from its source. */
export default function VideoShelf({ videos, className }: VideoShelfProps) {
    if (!videos.length) return null;
    return (
        <div className={cn('grid gap-6', videos.length > 1 && 'md:grid-cols-2', className)}>
            {videos.map((v) => (
                <figure key={v.id} className="nds-figure site-video">
                    <LiteYouTube videoId={v.videoId!} title={v.title} poster={posterSrc(v.videoId!, false)} duration={v.duration} />
                    <figcaption className="nds-figure__caption">
                        {v.summary}
                        <span className="nds-figure__credit">{v.publisher} on YouTube, {formatLinkDate(v.date)}</span>
                    </figcaption>
                </figure>
            ))}
        </div>
    );
}
