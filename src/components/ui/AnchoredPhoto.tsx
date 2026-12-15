import { AnchorLabel } from '@nirmal/design-system-react';
import { cn } from '@/lib/utils';

export interface Anchor {
    /** Position of the anchor point, in percent of the image width and height */
    x: number;
    y: number;
    title: string;
    detail?: string;
}

/**
 * A photograph with labels pinned to points in it, the way an AR headset
 * pins a note to a spot in a room. Uses the design system's AnchorLabel;
 * each label draws in once (instantly when reduced motion is on).
 */
export default function AnchoredPhoto({
    src,
    alt,
    width,
    height,
    anchors,
    className,
}: {
    src: string;
    alt: string;
    width: number;
    height: number;
    anchors: Anchor[];
    className?: string;
}) {
    return (
        <div className={cn('site-anchored', className)}>
            <img src={src} alt={alt} width={width} height={height} {...{ fetchpriority: "high" }} decoding="async" />
            {anchors.map((a, i) => (
                <AnchorLabel
                    key={a.title}
                    title={a.title}
                    subtitle={a.detail}
                    className="site-anchored__label"
                    style={{ left: `${a.x}%`, top: `${a.y}%`, animationDelay: `${300 + i * 400}ms` }}
                />
            ))}
        </div>
    );
}
