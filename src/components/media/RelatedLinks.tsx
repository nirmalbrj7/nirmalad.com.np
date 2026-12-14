import { cn } from '@/lib/utils';
import { formatLinkDate, kindLabels, linksByIds, linksFor, type LinkKind, type LinkTopic, type ProjectLink } from '@/data/links';

const kindRank: Record<LinkKind, number> = { press: 0, paper: 1, service: 2, record: 3, video: 4, code: 5, product: 6 };

interface RelatedLinksProps {
    ids?: string[];
    topic?: LinkTopic;
    /** 'pills' for a short inline list, 'list' for detail sections */
    variant?: 'pills' | 'list';
    tone?: 'light' | 'dark';
    /** Hide videos when they are already embedded nearby */
    excludeVideos?: boolean;
    label?: string;
    className?: string;
}

export default function RelatedLinks({ ids, topic, variant = 'pills', tone = 'light', excludeVideos, label = 'Coverage and sources', className }: RelatedLinksProps) {
    // Explicit ids keep their order; topic lists lead with press coverage, then newest first.
    let items: ProjectLink[] = ids
        ? linksByIds(ids)
        : topic
            ? [...linksFor(topic)].sort((a, b) => kindRank[a.kind] - kindRank[b.kind] || b.date.localeCompare(a.date))
            : [];
    if (excludeVideos) items = items.filter((l) => !l.videoId);
    if (!items.length) return null;
    const dark = tone === 'dark';

    if (variant === 'list') {
        return (
            <ul className={cn('divide-y', dark ? 'divide-white/15 border-y border-white/15' : 'divide-rule border-y border-rule', className)}>
                {items.map((l) => (
                    <li key={l.id} className="py-4">
                        <p className={cn('text-sm', dark ? 'text-white/60' : 'text-charcoal-500')}>
                            {kindLabels[l.kind]}, {l.publisher}{l.date && `, ${formatLinkDate(l.date)}`}
                        </p>
                        <a
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn('mt-0.5 block font-semibold leading-snug underline-offset-[3px] hover:underline', dark ? 'text-white' : 'text-ink hover:text-teal-700')}
                        >
                            {l.title}
                        </a>
                        <p className={cn('mt-1 text-sm', dark ? 'text-white/70' : 'text-charcoal-600')}>{l.summary}</p>
                        {l.highlights.length > 0 && (
                            <ul className={cn('mt-2 space-y-0.5 text-sm list-disc pl-5 marker:text-charcoal-300', dark ? 'text-white/70' : 'text-charcoal-600')}>
                                {l.highlights.map((h) => <li key={h}>{h}</li>)}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        );
    }

    // Same-publisher links would look identical; label those by title.
    const counts = items.reduce<Record<string, number>>((acc, l) => ({ ...acc, [l.publisher]: (acc[l.publisher] ?? 0) + 1 }), {});

    return (
        <div className={cn('text-sm', className)}>
            <span className={cn('mr-2', dark ? 'text-white/60' : 'text-charcoal-500')}>{label}:</span>
            {items.map((l, i) => (
                <span key={l.id}>
                    <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={l.title}
                        className={cn('underline underline-offset-[3px]', dark ? 'text-white decoration-white/40 hover:decoration-white' : 'text-teal-700 decoration-teal-300 hover:decoration-teal-700')}
                    >
                        {counts[l.publisher] > 1 ? `${l.publisher}: ${l.title}` : l.publisher}
                    </a>
                    {i < items.length - 1 && <span className={dark ? 'text-white/40' : 'text-charcoal-300'}>, </span>}
                </span>
            ))}
        </div>
    );
}
