import { VideoEmbed } from '@nirmal/design-system-react';

interface LiteYouTubeProps {
    videoId: string;
    title: string;
    /** Local poster image; nothing is requested from YouTube until play is pressed */
    poster: string;
    duration?: string;
    className?: string;
}

/** A YouTube video in the design system's VideoEmbed, using the privacy-enhanced player. */
export default function LiteYouTube({ videoId, title, poster, duration, className }: LiteYouTubeProps) {
    return (
        <VideoEmbed
            className={className}
            title={title}
            poster={poster}
            meta={duration}
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1`}
        />
    );
}
