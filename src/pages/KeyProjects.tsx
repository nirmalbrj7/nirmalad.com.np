import { useMemo, useState } from 'react';
import { Button, Card, CardBody, EmptyState, Figure, Select, Step, StepList, TextField } from '@nirmal/design-system-react';
import { ButtonLink, Link } from '@/components/ds/links';
import { projectCategories, allProjects, projectCountries, type Project } from '@/data/projects';
import { linkById, posterSrc } from '@/data/links';
import { imageSrc } from '@/data/media';
import RelatedLinks from '@/components/media/RelatedLinks';
import LiteYouTube from '@/components/media/LiteYouTube';
import { creditText, photoToItem, useLightbox } from '@/components/media/lightboxContext';
import { PageHeader, Section, Facts } from '@/components/ui/Page';

type MediaFilter = 'all' | 'video' | 'links';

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
                    research is on the <Link href="/research">research page</Link>.
                </p>
            </PageHeader>

            <Section title="Find a project" note={`${matches.size} of ${allProjects.length} shown`}>
                <form role="search" aria-label="Projects" onSubmit={(e) => e.preventDefault()} className="site-filters">
                    <TextField
                        className="site-filters__search"
                        type="search"
                        icon="search"
                        label="Search"
                        value={query}
                        onChange={(v) => setQuery(v)}
                        placeholder="Project, role or technology"
                    />
                    <Select
                        label="Area"
                        value={category}
                        onChange={(v) => setCategory(v)}
                        options={[{ value: '', label: 'All areas' }, ...projectCategories.map((c) => ({ value: c.id, label: `${c.name} (${c.projects.length})` }))]}
                    />
                    <Select
                        label="Country"
                        value={country}
                        onChange={(v) => setCountry(v)}
                        options={[{ value: '', label: 'All countries' }, ...projectCountries]}
                    />
                    <Select
                        label="Show"
                        value={media}
                        onChange={(v) => setMedia(v as MediaFilter)}
                        options={[
                            { value: 'all', label: 'All projects' },
                            { value: 'video', label: 'Projects with a video' },
                            { value: 'links', label: 'Projects with press or links' },
                        ]}
                    />
                    {hasFilters && <Button variant="ghost" iconStart="close" onClick={reset}>Clear filters</Button>}
                </form>
                <p className="nds-visually-hidden" aria-live="polite">{matches.size} projects shown</p>
            </Section>

            {visibleCategories.length === 0 ? (
                <Section title="No results">
                    <EmptyState
                        title="No projects match these filters"
                        actions={<Button variant="secondary" onClick={reset}>Clear the filters</Button>}
                    >
                        Clear the filters to see all {allProjects.length} projects.
                    </EmptyState>
                </Section>
            ) : (
                visibleCategories.map((cat) => (
                    <Section key={cat.id} id={cat.id} title={cat.name} note={cat.description}>
                        <div className="flex flex-col gap-14">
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

    const toggle = photo && videoId && (
        <Button variant="ghost" size="sm" iconStart={showVideo ? 'image' : 'play'} onClick={() => setShowVideo((v) => !v)}>
            {showVideo ? 'Show the photo instead' : 'Watch the video'}
        </Button>
    );

    if (videoId && showVideo) {
        return (
            <div className="flex flex-col items-start gap-2">
                <LiteYouTube className="w-full" videoId={videoId} title={project.title} poster={posterSrc(videoId)} />
                {toggle}
            </div>
        );
    }
    if (!photo) return null;
    return (
        <div className="flex flex-col items-start gap-2">
            <Figure
                className="w-full"
                src={imageSrc(photo.id, true)}
                alt={photo.alt}
                ratio="16 / 9"
                onZoom={() => open([photoToItem(photo)])}
                caption={photo.caption}
                credit={`Photo: ${creditText(photo)}`}
            />
            {toggle}
        </div>
    );
}

function ProjectEntry({ project }: { project: Project }) {
    const ev = project.evolution;

    return (
        <article className="max-w-3xl flex flex-col gap-4">
            <ProjectMedia project={project} />
            <div className="flex flex-col gap-1">
                <h3 className="nds-h3">{project.title}</h3>
                <p className="nds-body-sm nds-text-muted">
                    {project.role}, {project.period}. {project.location}.
                </p>
            </div>

            <p className="nds-body">{project.desc}</p>
            <p className="nds-body">{project.impact}</p>

            {project.stages && (
                <div>
                    <h4 className="nds-overline nds-text-muted mb-3">How a programme runs on it</h4>
                    <StepList>
                        {project.stages.map((s) => (
                            <Step key={s.name} title={s.name} level={4}><p>{s.detail}</p></Step>
                        ))}
                    </StepList>
                </div>
            )}

            <Facts
                grid
                items={project.stats.map((stat) => {
                    const src = stat.source ? linkById[stat.source] : undefined;
                    return {
                        label: stat.label,
                        value: src ? <Link href={src.url} title={`Source: ${src.publisher}, ${src.title}`}>{stat.value}</Link> : stat.value,
                    };
                })}
            />

            <p className="nds-body-sm nds-text-muted">Built with {project.tags.join(', ')}.</p>

            {ev && (
                <Card variant="flat" className="site-callout"><CardBody>
                    <p className="nds-body-sm font-bold">Later: {ev.from} became {ev.into}{ev.intoNote ? ` (${ev.intoNote})` : ''}</p>
                    <p className="nds-body-sm"><strong>{ev.title}.</strong> {ev.text}</p>
                    {ev.to && <p><Link href={ev.to} standalone>{ev.toLabel ?? 'Read more'}</Link></p>}
                </CardBody></Card>
            )}

            {(project.coverage?.length || project.caseStudy || project.website?.length) ? (
                <div className="flex flex-col gap-3">
                    {project.coverage && <RelatedLinks ids={project.coverage} />}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        {project.caseStudy && <ButtonLink href={`/research/${project.caseStudy}`} variant="secondary" size="sm">Read the case study</ButtonLink>}
                        {project.website?.map((l) => <Link key={l.url} href={l.url}>{l.label}</Link>)}
                    </div>
                </div>
            ) : null}
        </article>
    );
}
