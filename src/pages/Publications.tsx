import { useMemo, useState } from 'react';
import { Button, Checkbox, CodeBlock, EmptyState, SegmentedControl, Select, Step, StepList, TextField } from '@nirmal/design-system-react';
import { Anchor, ButtonLink, Link } from '@/components/ds/links';
import { publications, typeLabels, toApa, toBibtex, ME, type Publication, type PublicationType } from '@/data/publications';
import { useCrossrefCitations, hIndex } from '@/lib/useCrossrefCitations';
import { Award, PageHeader, Row, Rows, Section } from '@/components/ui/Page';

type Sort = 'newest' | 'cited';

const years = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);
const types = Array.from(new Set(publications.map((p) => p.type))) as PublicationType[];

// The three phases described in the ICIDS 2025 paper's abstract.
const phases = [
    { title: 'Collect', text: 'Gather lived socio-spatial experiences from a source community, such as a high school, and analyse how its spaces are laid out.' },
    { title: 'Synthesise', text: 'Work with experts in situated theatre and architecture to turn that material into AR narratives that reflect the source place.' },
    { title: 'Redeploy', text: 'Use the spatial data to adapt the narratives to new sites, such as another school or a university building. Tested with 48 participants.' },
];

export default function Publications() {
    const { counts, live } = useCrossrefCitations(publications);
    const [query, setQuery] = useState('');
    const [type, setType] = useState<PublicationType | ''>('');
    const [year, setYear] = useState<number | ''>('');
    const [firstAuthorOnly, setFirstAuthorOnly] = useState(false);
    const [sort, setSort] = useState<Sort>('newest');

    const list = useMemo(() => {
        const q = query.trim().toLowerCase();
        return publications
            .filter((p) => (!type || p.type === type) && (!year || p.year === year))
            .filter((p) => !firstAuthorOnly || p.authors[0] === ME)
            .filter((p) => !q || [p.title, p.venue, p.abstract, ...p.authors].join(' ').toLowerCase().includes(q))
            .sort((a, b) => (sort === 'cited'
                ? (counts[b.id] ?? -1) - (counts[a.id] ?? -1)
                : (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`)));
    }, [query, type, year, firstAuthorOnly, sort, counts]);

    const totalCitations = Object.values(counts).reduce((a, b) => a + b, 0);
    const h = hIndex(Object.values(counts));
    const hasFilters = Boolean(query || type || year || firstAuthorOnly);
    const reset = () => { setQuery(''); setType(''); setYear(''); setFirstAuthorOnly(false); };
    const featured = publications.find((p) => p.highlight);

    return (
        <>
            <PageHeader title="Publications">
                <p>
                    {publications.length} papers on augmented and virtual reality, spatial analysis and applied
                    machine learning. Each entry links to its DOI where it has one and can be copied as APA or BibTeX.
                </p>
                <p className="nds-body">
                    {totalCitations} citations and an h-index of {h},{' '}
                    {live ? 'counted live from Crossref' : 'from Crossref, September 2026'}.{' '}
                    Also on{' '}
                    <Link href="https://scholar.google.com/citations?user=3HxpopEAAAAJ&hl=en">Google Scholar</Link>
                    {' '}and{' '}
                    <Link href="https://orcid.org/0000-0003-1555-7867">ORCID</Link>.
                </p>
            </PageHeader>

            {featured && (
                <Section title="Latest paper">
                    <div className="flex flex-col gap-2 max-w-3xl">
                        <h3 className="nds-h3">
                            <Anchor href={`https://doi.org/${featured.doi}`} className="site-title-link">{featured.title}</Anchor>
                        </h3>
                        <p className="nds-body-sm nds-text-muted"><Authors authors={featured.authors} /></p>
                        <p className="nds-body-sm italic">{featured.venue}. {featured.details}</p>
                    </div>
                    <p className="prose-body max-w-measure">
                        The paper describes a method for making locative AR stories in three phases:
                    </p>
                    <StepList className="max-w-measure">
                        {phases.map((p) => (
                            <Step key={p.title} title={p.title} level={4}><p className="nds-text-muted">{p.text}</p></Step>
                        ))}
                    </StepList>
                    <div className="flex flex-wrap gap-3">
                        <ButtonLink href={`https://doi.org/${featured.doi}`} variant="primary" iconEnd="external">Read it on Springer</ButtonLink>
                        <CopyButton text={toBibtex(featured)} label="Copy BibTeX" />
                    </div>
                </Section>
            )}

            <Section title="All papers" note={`${list.length} of ${publications.length} shown`}>
                <form role="search" aria-label="Publications" onSubmit={(e) => e.preventDefault()} className="site-filters">
                    <TextField
                        className="site-filters__search"
                        type="search"
                        icon="search"
                        label="Search"
                        value={query}
                        onChange={(v) => setQuery(v)}
                        placeholder="Title, venue or co-author"
                    />
                    <Select
                        label="Type"
                        value={type}
                        onChange={(v) => setType(v as PublicationType | '')}
                        options={[{ value: '', label: 'All types' }, ...types.map((t) => ({ value: t, label: typeLabels[t] }))]}
                    />
                    <Select
                        label="Year"
                        value={year === '' ? '' : String(year)}
                        onChange={(v) => setYear(v ? Number(v) : '')}
                        options={[{ value: '', label: 'All years' }, ...years.map((y) => String(y))]}
                    />
                    <Select
                        label="Sort"
                        value={sort}
                        onChange={(v) => setSort(v as Sort)}
                        options={[{ value: 'newest', label: 'Newest first' }, { value: 'cited', label: 'Most cited' }]}
                    />
                    <Checkbox label="First author only" checked={firstAuthorOnly} onChange={(c) => setFirstAuthorOnly(c)} />
                    {hasFilters && <Button variant="ghost" iconStart="close" onClick={reset}>Clear filters</Button>}
                </form>

                <p className="nds-visually-hidden" aria-live="polite">{list.length} publications shown</p>

                {list.length === 0 ? (
                    <EmptyState
                        title="No papers match these filters"
                        actions={<Button variant="secondary" onClick={reset}>Clear the filters</Button>}
                    >
                        Clear the filters to see all {publications.length} papers.
                    </EmptyState>
                ) : (
                    <Rows>
                        {list.map((pub) => <PublicationEntry key={pub.id} pub={pub} citations={counts[pub.id]} />)}
                    </Rows>
                )}
            </Section>
        </>
    );
}

function Authors({ authors }: { authors: string[] }) {
    return (
        <>
            {authors.map((author, i) => (
                <span key={author}>
                    {author === ME ? <strong className="text-text">{author}</strong> : author}
                    {i < authors.length - 1 ? ', ' : ''}
                </span>
            ))}
        </>
    );
}

function PublicationEntry({ pub, citations }: { pub: Publication; citations?: number }) {
    const [open, setOpen] = useState(false);
    const [cite, setCite] = useState<'apa' | 'bibtex' | null>(null);
    const url = pub.doi ? `https://doi.org/${pub.doi}` : undefined;
    const citeText = cite === 'apa' ? toApa(pub) : cite === 'bibtex' ? toBibtex(pub) : '';

    return (
        <Row
            meta={
                <>
                    <span className="block">{pub.year}</span>
                    <span className="block font-normal">{typeLabels[pub.type]}</span>
                    {citations != null && <span className="block font-normal" title="Crossref citation count">{citations} {citations === 1 ? 'citation' : 'citations'}</span>}
                </>
            }
            title={url ? <Anchor href={url}>{pub.title}</Anchor> : pub.title}
        >
            <p className="nds-body-sm nds-text-muted"><Authors authors={pub.authors} /></p>
            <p className="nds-body-sm">
                <em>{pub.venue}</em>
                {pub.volume && <>, {pub.volume}{pub.issue && `(${pub.issue})`}</>}
                {pub.pages && <>, pp. {pub.pages}</>}
            </p>
            {pub.details && <p className="nds-body-sm nds-text-muted">{pub.details}</p>}
            {pub.award && <Award>{pub.award}</Award>}

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 -ml-3">
                <Button variant="ghost" size="sm" iconEnd={open ? 'chevron-up' : 'chevron-down'} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
                    {open ? 'Hide summary' : 'Summary'}
                </Button>
                <Button variant="ghost" size="sm" iconEnd={cite ? 'chevron-up' : 'quote'} onClick={() => setCite((c) => (c ? null : 'apa'))} aria-expanded={Boolean(cite)}>
                    {cite ? 'Hide citation' : 'Cite'}
                </Button>
                {url && <Link href={url} className="ml-3 nds-body-sm">DOI {pub.doi}</Link>}
            </div>

            {open && <p className="nds-body max-w-measure">{pub.abstract}</p>}

            {cite && (
                <div className="flex flex-col gap-3">
                    <SegmentedControl
                        label="Citation format"
                        size="sm"
                        value={cite}
                        onChange={(v) => setCite(v as 'apa' | 'bibtex')}
                        options={[{ value: 'apa', label: 'APA' }, { value: 'bibtex', label: 'BibTeX' }]}
                    />
                    <CodeBlock className="site-codeblock--wrap" label={cite === 'apa' ? 'APA' : 'BibTeX'} code={citeText} />
                </div>
            )}
        </Row>
    );
}

function CopyButton({ text, label }: { text: string; label: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            /* clipboard blocked; the text stays visible to select manually */
        }
    };
    return (
        <>
            <Button variant="secondary" iconStart={copied ? 'check' : 'copy'} onClick={copy}>{copied ? 'Copied' : label}</Button>
            <span className="nds-visually-hidden" aria-live="polite">{copied ? 'BibTeX copied' : ''}</span>
        </>
    );
}
