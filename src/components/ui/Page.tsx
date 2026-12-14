import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Layout primitives shared by every page.
 *
 * Pages are a column of sections. On wide screens each section has a narrow
 * left column for its heading and a wide right column for the content, like
 * the margin notes in a field notebook. On phones the two stack.
 */

export function Container({ children, className }: { children: ReactNode; className?: string }) {
    return <div className={cn('max-w-6xl mx-auto px-5 sm:px-8', className)}>{children}</div>;
}

export function PageHeader({ title, children, aside }: { title: string; children?: ReactNode; aside?: ReactNode }) {
    return (
        <Container className="pt-12 md:pt-20 pb-10 md:pb-14">
            <div className={cn(aside && 'grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end')}>
                <div>
                    <h1 className="text-4xl md:text-[3.25rem] leading-[1.08] font-semibold tracking-[-0.02em]">{title}</h1>
                    {children && <div className="mt-5 max-w-measure prose-body text-lg md:text-[1.2rem] space-y-4">{children}</div>}
                </div>
                {aside}
            </div>
        </Container>
    );
}

export function Section({
    title,
    id,
    note,
    children,
    className,
}: {
    title: string;
    id?: string;
    /** Short line under the heading, e.g. a link to see everything */
    note?: ReactNode;
    children: ReactNode;
    className?: string;
}) {
    return (
        <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={cn('scroll-mt-20', className)}>
            <Container className="py-10 md:py-14 border-t border-rule grid gap-6 md:gap-10 md:grid-cols-[13rem_minmax(0,1fr)]">
                <div>
                    <h2 id={id ? `${id}-title` : undefined} className="text-xl md:text-[1.35rem] font-semibold tracking-tight md:sticky md:top-24">{title}</h2>
                    {note && <div className="mt-2 text-sm text-charcoal-500">{note}</div>}
                </div>
                <div className="min-w-0">{children}</div>
            </Container>
        </section>
    );
}

/** One entry in a list: a meta column (dates, place) beside the content. */
export function Row({ meta, children, className }: { meta?: ReactNode; children: ReactNode; className?: string }) {
    return (
        <li className={cn('grid gap-1 sm:gap-6 sm:grid-cols-[8.5rem_minmax(0,1fr)] py-5 border-b border-rule last:border-b-0 first:pt-0', className)}>
            <div className="text-sm text-charcoal-500 tabular-nums sm:pt-1">{meta}</div>
            <div className="min-w-0">{children}</div>
        </li>
    );
}

/** Small key–value facts, e.g. participants, headset, venue. */
export function Facts({ items, className }: { items: { label: string; value: ReactNode }[]; className?: string }) {
    return (
        <dl className={cn('flex flex-wrap gap-x-8 gap-y-2 text-sm', className)}>
            {items.map((f) => (
                <div key={f.label}>
                    <dt className="text-charcoal-500">{f.label}</dt>
                    <dd className="font-semibold text-ink">{f.value}</dd>
                </div>
            ))}
        </dl>
    );
}
