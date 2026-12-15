import type { ReactNode } from 'react';
import {
    Badge,
    DescriptionList,
    Entry,
    EntryList,
    PageHeader as NdsPageHeader,
    PageSection,
} from '@nirmal/design-system-react';
import { cn } from '@/lib/utils';

/**
 * Layout pieces shared by every page, built on the design system's page parts.
 *
 * A page is a PageHeader and a column of PageSections. On wide screens each
 * section has its heading in a narrow left column; on phones the two stack.
 */

export function Container({ children, className }: { children: ReactNode; className?: string }) {
    return <div className={cn('site-container', className)}>{children}</div>;
}

export function PageHeader({
    title,
    overline,
    children,
    actions,
    aside,
    asideLabel,
    above,
}: {
    title: string;
    /** Breadcrumbs or a back link above the header */
    above?: ReactNode;
    overline?: string;
    children?: ReactNode;
    actions?: ReactNode;
    aside?: ReactNode;
    asideLabel?: string;
}) {
    return (
        <Container>
            {above && <div className="site-above">{above}</div>}
            <NdsPageHeader title={title} overline={overline} lede={children} actions={actions} aside={aside} asideLabel={asideLabel} />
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
        <Container className={className}>
            <PageSection title={title} id={id} note={note}>{children}</PageSection>
        </Container>
    );
}

/** A list of dated entries. */
export function Rows({ children, ordered = false, className }: { children: ReactNode; ordered?: boolean; className?: string }) {
    return <EntryList ordered={ordered} className={className}>{children}</EntryList>;
}

/** One dated entry: the meta column (dates, place) beside the title and content. */
export function Row({
    meta,
    title,
    href,
    sub,
    milestone,
    children,
    className,
}: {
    meta?: ReactNode;
    title?: ReactNode;
    href?: string;
    sub?: ReactNode;
    milestone?: boolean;
    children?: ReactNode;
    className?: string;
}) {
    return <Entry meta={meta} title={title} href={href} sub={sub} milestone={milestone} className={className}>{children}</Entry>;
}

/** Small named facts, e.g. participants, headset, venue. */
export function Facts({ items, grid, className }: { items: { label: string; value: ReactNode; note?: ReactNode }[]; grid?: boolean; className?: string }) {
    return <DescriptionList grid={grid} className={className} items={items.map((f) => ({ term: f.label, value: f.value, note: f.note }))} />;
}

/** An award or result on an entry, e.g. second place in Call for Code. */
export function Award({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <p className={cn('site-award', className)}>
            <Badge tone="sun" icon="star">{children}</Badge>
        </p>
    );
}
