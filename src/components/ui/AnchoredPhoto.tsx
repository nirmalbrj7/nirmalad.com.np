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
 * pins a note to a spot in a room. The pins draw in once when the page
 * loads (instantly when reduced motion is on); nothing else moves.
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
        <div className={cn('relative overflow-hidden rounded-sm bg-charcoal-900', className)}>
            <img src={src} alt={alt} width={width} height={height} className="block w-full h-auto" fetchPriority="high" />
            {anchors.map((a, i) => (
                <div
                    key={a.title}
                    className="absolute flex items-center"
                    style={{ left: `${a.x}%`, top: `${a.y}%`, transform: 'translate(-7px, -7px)' }}
                >
                    <span
                        className="anchor-dot relative block w-3.5 h-3.5 shrink-0 rounded-full bg-white ring-[3px] ring-teal-600"
                        style={{ animationDelay: `${300 + i * 400}ms` }}
                        aria-hidden="true"
                    />
                    <span
                        className="anchor-line block h-px w-6 sm:w-12 bg-white shadow-[0_0_0_0.5px_rgba(27,36,48,0.4)] origin-left"
                        style={{ animationDelay: `${550 + i * 400}ms` }}
                        aria-hidden="true"
                    />
                    <span
                        className="anchor-label block max-w-[11rem] sm:max-w-[17rem] rounded-sm bg-white/95 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 text-ink shadow-[0_1px_2px_rgba(27,36,48,0.25)]"
                        style={{ animationDelay: `${800 + i * 400}ms` }}
                    >
                        <span className="block text-xs sm:text-sm font-semibold leading-tight">{a.title}</span>
                        {a.detail && <span className="block mt-0.5 text-[11px] sm:text-[0.8rem] leading-snug text-charcoal-600">{a.detail}</span>}
                    </span>
                </div>
            ))}
        </div>
    );
}
