import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import catalog from '@/data/openSourceProjects.json';
import { Container, PageHeader, Section } from '@/components/ui/Page';

type Project = {
    name: string;
    kind: string;
    summary: string;
    useCases: string[];
    stack: string[];
    start: string;
    links: string[][];
    notes?: string;
    example?: string;
    privacyUrl?: string;
    media?: { src: string; alt: string; credit?: string }[];
};

export default function ProjectDetail() {
    const { projectId } = useParams();
    const projects: Record<string, Project> = catalog;
    const project = projectId && Object.prototype.hasOwnProperty.call(projects, projectId) ? projects[projectId] : undefined;

    useEffect(() => {
        if (!project) return;
        const previousTitle = document.title;
        document.title = `${project.name} | Nirmal Adhikari`;
        const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
        const oldDescription = description?.content;
        if (description) description.content = project.summary;
        return () => {
            document.title = previousTitle;
            if (description && oldDescription !== undefined) description.content = oldDescription;
        };
    }, [project]);

    if (!project) return <Navigate to="/open-source" replace />;

    return (
        <article>
            <Container className="pt-10 md:pt-14">
                <Link to="/open-source" className="text-sm link">Back to open source</Link>
            </Container>
            <PageHeader title={project.name}>
                <p>{project.summary}</p>
            </PageHeader>
            <Container className="-mt-4 pb-10 md:pb-14">
                <p className="text-sm text-charcoal-600">
                    <span className="font-semibold text-ink">{project.kind}.</span> Built with {project.stack.join(', ')}.
                </p>
                {(project.links.length > 0 || project.privacyUrl) && (
                    <ul aria-label="Project links" className="mt-5 flex flex-wrap items-center gap-3">
                        {project.links.map(([label, url], index) => (
                            <li key={url}>
                                <a href={url} className={index === 0 ? 'btn-solid' : 'btn-line'}>{label}</a>
                            </li>
                        ))}
                        {project.privacyUrl && <li><a href={project.privacyUrl} className="link text-sm">Privacy policy</a></li>}
                    </ul>
                )}
            </Container>

            {project.media?.length ? (
                <Section title="Screenshots">
                    <div className={`grid gap-6 ${project.media.length > 1 ? 'md:grid-cols-2' : ''}`}>
                        {project.media.map(item => (
                            <figure key={item.src}>
                                <a href={item.src} aria-label={`Open full-size image: ${item.alt}`} className="block rounded-sm ring-1 ring-rule bg-white overflow-hidden">
                                    <img src={item.src} alt={item.alt} loading="lazy" className="mx-auto max-h-[34rem] w-full object-contain" />
                                </a>
                                <figcaption className="mt-2 text-sm text-charcoal-600">{item.alt}.{item.credit && <> Credit: {item.credit}.</>}</figcaption>
                            </figure>
                        ))}
                    </div>
                </Section>
            ) : null}

            {project.useCases.length > 0 && (
                <Section title="What it does">
                    <ul className="list-disc space-y-2 pl-5 prose-body text-base max-w-measure marker:text-charcoal-400">
                        {project.useCases.map(item => <li key={item}>{item}</li>)}
                    </ul>
                </Section>
            )}

            <Section title="Getting started">
                <p className="prose-body text-base max-w-measure">{project.start}</p>
                {project.example && (
                    <pre className="mt-4 max-w-full overflow-auto rounded-sm bg-ink p-4 text-sm leading-relaxed text-white" tabIndex={0} aria-label="Usage example"><code>{project.example}</code></pre>
                )}
                {project.notes && <p className="mt-5 text-sm text-charcoal-600 max-w-measure">{project.notes}</p>}
            </Section>
        </article>
    );
}
