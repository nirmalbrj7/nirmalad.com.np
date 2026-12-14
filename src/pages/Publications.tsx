import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { publications, typeLabels, toApa, toBibtex, ME, type Publication, type PublicationType } from '@/data/publications';
import { useCrossrefCitations, hIndex } from '@/lib/useCrossrefCitations';
import { PageHeader, Row, Section } from '@/components/ui/Page';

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
                <p className="font-sans text-base text-charcoal-600">
                    {totalCitations} citations and an h-index of {h},{' '}
                    {live ? 'counted live from Crossref' : 'from Crossref, September 2026'}.{' '}
                    Also on{' '}
                    <a href="https://scholar.google.com/citations?user=3HxpopEAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="link">Google Scholar</a>
                    {' '}and{' '}
                    <a href="https://orcid.org/0000-0003-1555-7867" target="_blank" rel="noopener noreferrer" className="link">ORCID</a>.
                </p>
            </PageHeader>

            {featured && (
                <Section title="Latest paper">
                    <h3 className="text-2xl font-semibold leading-snug tracking-tight max-w-3xl">
                        <a href={`https://doi.org/${featured.doi}`} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">{featured.title}</a>
                    </h3>
                    <p className="mt-2 text-sm text-charcoal-600"><Authors authors={featured.authors} /></p>
                    <p className="mt-1 text-sm font-serif italic text-charcoal-700">{featured.venue}. {featured.details}</p>
                    <p className="mt-4 prose-body max-w-measure">
                        The paper describes a method for making locative AR stories in three phases:
                    </p>
                    <ol className="mt-4 grid gap-6 sm:grid-cols-3 max-w-4xl">
                        {phases.map((p, i) => (
                            <li key={p.title} className="border-t-2 border-ink pt-3">
                                <p className="font-semibold"><span className="tabular-nums text-charcoal-500 mr-2">{i + 1}</span>{p.title}</p>
                                <p className="mt-1 text-charcoal-700">{p.text}</p>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <a href={`https://doi.org/${featured.doi}`} target="_blank" rel="noopener noreferrer" className="btn-solid">Read it on Springer</a>
                        <CopyButton text={toBibtex(featured)} label="Copy BibTeX" />
                    </div>
                </Section>
            )}

            <Section title="All papers" note={`${list.length} of ${publications.length} shown`}>
                <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-wrap items-end gap-x-4 gap-y-3 pb-6 border-b border-rule">
                    <label className="flex-1 min-w-[14rem]">
                        <span className="block text-sm text-charcoal-600 mb-1">Search</span>
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Title, venue or co-author"
                            className="w-full rounded-md border border-charcoal-300 bg-white px-3 py-2 text-[0.95rem] placeholder:text-charcoal-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"
                        />
                    </label>
                    <Select label="Type" value={type} onChange={(v) => setType(v as PublicationType | '')}>
                        <option value="">All types</option>
                        {types.map((t) => <option key={t} value={t}>{typeLabels[t]}</option>)}
                    </Select>
                    <Select label="Year" value={year === '' ? '' : String(year)} onChange={(v) => setYear(v ? Number(v) : '')}>
                        <option value="">All years</option>
                        {years.map((y) => <option key={y} value={y}>{y}</option>)}
                    </Select>
                    <Select label="Sort" value={sort} onChange={(v) => setSort(v as Sort)}>
                        <option value="newest">Newest first</option>
                        <option value="cited">Most cited</option>
                    </Select>
                    <label className="inline-flex items-center gap-2 py-2 text-sm">
                        <input type="checkbox" checked={firstAuthorOnly} onChange={(e) => setFirstAuthorOnly(e.target.checked)} className="w-4 h-4 accent-teal-600" />
                        First author only
                    </label>
                    {hasFilters && (
                        <button type="button" onClick={reset} className="py-2 text-sm link">Clear filters</button>
                    )}
                </form>

                <p className="sr-only" aria-live="polite">{list.length} publications shown</p>

                {list.length === 0 ? (
                    <p className="py-10 text-charcoal-600">
                        No papers match these filters. <button onClick={reset} className="link">Clear the filters</button> to see all {publications.length}.
                    </p>
                ) : (
                    <ul className="pt-6">
                        {list.map((pub) => <PublicationEntry key={pub.id} pub={pub} citations={counts[pub.id]} />)}
                    </ul>
                )}
            </Section>
        </>
    );
}

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
    return (
        <label>
            <span className="block text-sm text-charcoal-600 mb-1">{label}</span>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="rounded-md border border-charcoal-300 bg-white px-3 py-2 text-[0.95rem] focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25"
            >
                {children}
            </select>
        </label>
    );
}

function Authors({ authors }: { authors: string[] }) {
    return (
        <>
            {authors.map((author, i) => (
                <span key={author}>
                    {author === ME ? <strong className="font-semibold text-ink">{author}</strong> : author}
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
                    <span className="block">{typeLabels[pub.type]}</span>
                    {citations != null && <span className="block" title="Crossref citation count">{citations} {citations === 1 ? 'citation' : 'citations'}</span>}
                </>
            }
        >
            <h3 className="text-lg font-semibold leading-snug">
                {url ? <a href={url} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">{pub.title}</a> : pub.title}
            </h3>
            <p className="mt-1 text-sm text-charcoal-600"><Authors authors={pub.authors} /></p>
            <p className="mt-1 text-sm font-serif italic text-charcoal-700">
                {pub.venue}
                {pub.volume && <span className="not-italic">, {pub.volume}{pub.issue && `(${pub.issue})`}</span>}
                {pub.pages && <span className="not-italic">, pp. {pub.pages}</span>}
            </p>
            {pub.details && <p className="text-sm text-charcoal-500">{pub.details}</p>}
            {pub.award && <p className="mt-1 text-sm font-semibold text-coral-600">{pub.award}</p>}

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="link">
                    {open ? 'Hide summary' : 'Summary'}
                </button>
                <button onClick={() => setCite((c) => (c ? null : 'apa'))} aria-expanded={Boolean(cite)} className="link">
                    {cite ? 'Hide citation' : 'Cite'}
                </button>
                {url && <a href={url} target="_blank" rel="noopener noreferrer" className="link">DOI {pub.doi}</a>}
            </div>

            {open && <p className="mt-3 prose-body text-base max-w-measure">{pub.abstract}</p>}

            {cite && (
                <div className="mt-3 rounded-md border border-rule bg-sand-50 p-3">
                    <div className="flex flex-wrap items-center gap-2 mb-2" role="group" aria-label="Citation format">
                        {(['apa', 'bibtex'] as const).map((f) => (
                            <button
                                key={f}
                                onClick={() => setCite(f)}
                                aria-pressed={cite === f}
                                className={cn('px-2.5 py-1 rounded-sm text-sm', cite === f ? 'bg-ink text-white' : 'text-charcoal-600 hover:text-ink')}
                            >
                                {f === 'apa' ? 'APA' : 'BibTeX'}
                            </button>
                        ))}
                        <span className="flex-1" />
                        <CopyButton text={citeText} label="Copy" />
                    </div>
                    <pre className="text-xs font-mono whitespace-pre-wrap break-words leading-relaxed text-charcoal-800">{citeText}</pre>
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
        <button onClick={copy} className="btn-line py-1.5" aria-live="polite">
            {copied ? 'Copied' : label}
        </button>
    );
}
