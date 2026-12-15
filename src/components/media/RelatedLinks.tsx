import { Badge } from '@nirmal/design-system-react';
import { Link } from '@/components/ds/links';
import { cn } from '@/lib/utils';
import { formatLinkDate, kindLabels, linksByIds, linksFor, type LinkKind, type LinkTopic, type ProjectLink } from '@/data/links';

const kindRank: Record<LinkKind, number> = { press: 0, paper: 1, service: 2, record: 3, video: 4, code: 5, product: 6 };

interface RelatedLinksProps {
    ids?: string[];
    topic?: LinkTopic;
    /** 'inline' for a short list in a sentence, 'list' for detail sections */
    variant?: 'pills' | 'list';
    /** Hide videos when they are already embedded nearby */
    excludeVideos?: boolean;
    label?: string;
    className?: string;
}

export default function RelatedLinks({ ids, topic, variant = 'pills', excludeVideos, label = 'Coverage and sources', className }: RelatedLinksProps) {
    // Explicit ids keep their order; topic lists lead with press coverage, then newest first.
    let items: ProjectLink[] = ids
        ? linksByIds(ids)
        : topic
            ? [...linksFor(topic)].sort((a, b) => kindRank[a.kind] - kindRank[b.kind] || b.date.localeCompare(a.date))
            : [];
    if (excludeVideos) items = items.filter((l) => !l.videoId);
    if (!items.length) return null;

    if (variant === 'list') {
        return (
            <ul className={cn('nds-entries site-links', className)}>
                {items.map((l) => (
                    <li key={l.id} className="nds-entry">
                        <p className="nds-entry__meta">
                            <Badge>{kindLabels[l.kind]}</Badge>
                            {l.date && <span className="block mt-1">{formatLinkDate(l.date)}</span>}
                        </p>
                        <div className="nds-entry__body">
                            <h3 className="nds-entry__title"><Link href={l.url}>{l.title}</Link></h3>
                            <p className="nds-entry__sub">{l.publisher}</p>
                            <p>{l.summary}</p>
                            {l.highlights.length > 0 && (
                                <ul className="site-bullets">
                                    {l.highlights.map((h) => <li key={h}>{h}</li>)}
                                </ul>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        );
    }

    // Same-publisher links would look identical; label those by title.
    const counts = items.reduce<Record<string, number>>((acc, l) => ({ ...acc, [l.publisher]: (acc[l.publisher] ?? 0) + 1 }), {});

    return (
        <p className={cn('nds-body-sm', className)}>
            <span className="nds-text-muted mr-2">{label}:</span>
            {items.map((l, i) => (
                <span key={l.id}>
                    <Link href={l.url} title={l.title}>{counts[l.publisher] > 1 ? `${l.publisher}: ${l.title}` : l.publisher}</Link>
                    {i < items.length - 1 && <span className="nds-text-muted">, </span>}
                </span>
            ))}
        </p>
    );
}
