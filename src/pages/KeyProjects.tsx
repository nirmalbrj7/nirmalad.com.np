import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { projectCategories, allProjects, projectCountries, type Project } from '@/data/projects';
import { linkById, posterSrc } from '@/data/links';
import { imageSrc } from '@/data/media';
import RelatedLinks from '@/components/media/RelatedLinks';
import LiteYouTube from '@/components/media/LiteYouTube';
import { creditText, photoToItem, useLightbox } from '@/components/media/lightboxContext';
import { PageHeader, Section, Facts } from '@/components/ui/Page';

type MediaFilter = 'all' | 'video' | 'links';

const fieldClass = 'rounded-md border border-charcoal-300 bg-white px-3 py-2 text-[0.95rem] focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25';

export default function KeyProjects() {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('');
    const [country, setCountry] = useState('');
    const [media, setMedia] = useState<MediaFilter>('all');

    const matches = useMemo(() => {
        const q = query.trim().toLowerCase();
        return new Set(
            allProjects
                .filter((p) => !category || p.category.id === category)
                .filter((p) => !country || p.countries.includes(country))
                .filter((p) => media === 'all' || (media === 'video' ? Boolean(p.videoId) : (p.coverage?.length ?? 0) > 0))
                .filter((p) => !q || [p.title, p.role, p.location, p.desc, p.impact, ...p.tags].join(' ').toLowerCase().includes(q))
                .map((p) => p.id),
        );
    }, [query, category, country, media]);

    const visibleCategories = projectCategories
        .map((c) => ({ ...c, projects: c.projects.filter((p) => matches.has(p.id)) }))
        .filter((c) => c.projects.length > 0);

    const hasFilters = Boolean(query || category || country || media !== 'all');
    const reset = () => { setQuery(''); setCategory(''); setCountry(''); setMedia('all'); };

    return (
        <>
            <PageHeader title="Projects">
                <p>
                    Software and programmes I worked on at Build Change between 2018 and 2023, grouped by what
                    they were for. Photos, videos and press coverage are included where they exist. My current
                    research is on the <Link to="/research" className="link">research page</Link>.
                </p>
            </PageHeader>

            <Section title="Find a project" note={`${matches.size} of ${allProjects.length} shown`}>
                <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-wrap items-end gap-x-4 gap-y-3">
                    <label className="flex-1 min-w-[14rem]">
                        <span className="block text-sm text-charcoal-600 mb-1">Search</span>
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Project, role or technology"
                            className={cn(fieldClass, 'w-full placeholder:text-charcoal-400')}
                        />
                    </label>
                    <label>
                        <span className="block text-sm text-charcoal-600 mb-1">Area</span>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className={fieldClass}>
                            <option value="">All areas</option>
                            {projectCategories.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.projects.length})</option>)}
                        </select>
                    </label>
                    <label>
                        <span className="block text-sm text-charcoal-600 mb-1">Country</span>
                        <select value={country} onChange={(e) => setCountry(e.target.value)} className={fieldClass}>
                            <option value="">All countries</option>
                            {projectCountries.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </label>
                    <label>
                        <span className="block text-sm text-charcoal-600 mb-1">Show</span>
                        <select value={media} onChange={(e) => setMedia(e.target.value as MediaFilter)} className={fieldClass}>
                            <option value="all">All projects</option>
                            <option value="video">Projects with a video</option>
                            <option value="links">Projects with press or links</option>
                        </select>
                    </label>
                    {hasFilters && <button type="button" onClick={reset} className="py-2 text-sm link">Clear filters</button>}
                </form>
                <p className="sr-only" aria-live="polite">{matches.size} projects shown</p>
            </Section>

            {visibleCategories.length === 0 ? (
                <Section title="No results">
                    <p className="text-charcoal-600">
                        No projects match these filters. <button onClick={reset} className="link">Clear the filters</button> to see all {allProjects.length}.
                    </p>
                </Section>
            ) : (
                visibleCategories.map((cat) => (
                    <Section key={cat.id} id={cat.id} title={cat.name} note={cat.description}>
                        <div className="space-y-14">
                            {cat.projects.map((project) => <ProjectEntry key={project.id} project={project} />)}
                        </div>
                    </Section>
                ))
            )}
        </>
    );
}

function ProjectMedia({ project }: { project: Project }) {
    const { open } = useLightbox();
    const [showVideo, setShowVideo] = useState(!project.photo);
    const { photo, videoId } = project;

    if (!photo && !videoId) return null;

    return (
        <figure className="mb-5">
            {videoId && showVideo ? (
                <LiteYouTube videoId={videoId} title={project.title} poster={posterSrc(videoId)} />
            ) : photo ? (
                <button
                    type="button"
                    onClick={() => open([photoToItem(photo)])}
                    className="block w-full aspect-video overflow-hidden rounded-sm bg-sand-100 ring-1 ring-rule cursor-zoom-in"
                    aria-label={`Enlarge photo: ${photo.alt}`}
                >
                    <img src={imageSrc(photo.id, true)} alt={photo.alt} loading="lazy" className="w-full h-full object-cover" />
                </button>
            ) : null}
            <figcaption className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-charcoal-500">
                {photo && !showVideo && <span>{photo.caption} Photo: {creditText(photo)}.</span>}
                {photo && videoId && (
                    <button onClick={() => setShowVideo((v) => !v)} className="link text-xs">
                        {showVideo ? 'Show the photo instead' : 'Watch the video'}
                    </button>
                )}
            </figcaption>
        </figure>
    );
}

function ProjectEntry({ project }: { project: Project }) {
    const ev = project.evolution;

    return (
        <article className="max-w-3xl">
            <ProjectMedia project={project} />
            <h3 className="text-2xl font-semibold tracking-tight leading-snug">{project.title}</h3>
            <p className="mt-1 text-sm text-charcoal-600">
                {project.role}, {project.period}. {project.location}.
            </p>

            <p className="mt-4 prose-body text-base">{project.desc}</p>
            <p className="mt-3 prose-body text-base">{project.impact}</p>

            {project.stages && (
                <div className="mt-5">
                    <h4 className="text-sm font-semibold">How a programme runs on it</h4>
                    <ol className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2 text-sm list-decimal pl-5 marker:text-charcoal-400">
                        {project.stages.map((s) => (
                            <li key={s.name}><span className="font-semibold">{s.name}:</span> <span className="text-charcoal-700">{s.detail}</span></li>
                        ))}
                    </ol>
                </div>
            )}

            <Facts
                className="mt-5"
                items={project.stats.map((stat) => {
                    const src = stat.source ? linkById[stat.source] : undefined;
                    return {
                        label: stat.label,
                        value: src ? (
                            <a href={src.url} target="_blank" rel="noopener noreferrer" className="link" title={`Source: ${src.publisher}, ${src.title}`}>
                                {stat.value}
                            </a>
                        ) : stat.value,
                    };
                })}
            />

            <p className="mt-4 text-sm text-charcoal-500">Built with {project.tags.join(', ')}.</p>

            {ev && (
                <div className="mt-5 border-l-2 border-coral-400 pl-4">
                    <p className="text-sm font-semibold">Later: {ev.from} became {ev.into}{ev.intoNote ? ` (${ev.intoNote})` : ''}</p>
                    <p className="mt-1 text-sm text-charcoal-700"><span className="font-semibold">{ev.title}.</span> {ev.text}</p>
                    {ev.to && <Link to={ev.to} className="mt-1 inline-block text-sm link">{ev.toLabel ?? 'Read more'}</Link>}
                </div>
            )}

            {(project.coverage?.length || project.caseStudy || project.website?.length) ? (
                <div className="mt-5 space-y-3">
                    {project.coverage && <RelatedLinks ids={project.coverage} />}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                        {project.caseStudy && <Link to={`/research/${project.caseStudy}`} className="btn-line py-1.5">Read the case study</Link>}
                        {project.website?.map((l) => (
                            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link">{l.label}</a>
                        ))}
                    </div>
                </div>
            ) : null}
        </article>
    );
}
