import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Breadcrumbs, CodeBlock, Figure, Gallery } from '@nirmal/design-system-react';
import { ButtonLink, Link } from '@/components/ds/links';
import { useSpaCapture } from '@/components/ds/spa';
import { useLightbox } from '@/components/media/lightboxContext';
import catalog from '@/data/openSourceProjects.json';
import { PageHeader, Section } from '@/components/ui/Page';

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

    const spa = useSpaCapture();
    const { open } = useLightbox();

    if (!project) return <Navigate to="/open-source" replace />;
    const shots = (project.media ?? []).map((m) => ({ src: m.src, alt: m.alt, caption: m.alt, credit: m.credit ? { text: m.credit } : undefined }));

    return (
        <article>
            <PageHeader
                title={project.name}
                overline={project.kind}
                actions={project.links.length > 0 ? project.links.map(([label, url], index) => (
                    <ButtonLink key={url} href={url} variant={index === 0 ? 'primary' : 'secondary'}>{label}</ButtonLink>
                )) : undefined}
                above={<Breadcrumbs onClickCapture={spa} items={[{ label: 'Open source', href: '/open-source' }, { label: project.name }]} />}
            >
                <p>{project.summary}</p>
                <p className="nds-body-sm">Built with {project.stack.join(', ')}.</p>
                {project.privacyUrl && <p className="nds-body-sm"><Link href={project.privacyUrl}>Privacy policy</Link></p>}
            </PageHeader>

            {shots.length ? (
                <Section title="Screenshots">
                    <Gallery label="Screenshots" min={shots.length > 1 ? '20rem' : '100%'}>
                        {shots.map((item, i) => (
                            <Figure
                                key={item.src}
                                className="site-figure--contain"
                                src={item.src}
                                alt={item.alt}
                                ratio="16 / 10"
                                onZoom={() => open(shots, i)}
                                caption={`${item.alt}.`}
                                credit={item.credit && `Credit: ${item.credit.text}.`}
                            />
                        ))}
                    </Gallery>
                </Section>
            ) : null}

            {project.useCases.length > 0 && (
                <Section title="What it does">
                    <ul className="site-bullets site-bullets--body max-w-measure">
                        {project.useCases.map(item => <li key={item}>{item}</li>)}
                    </ul>
                </Section>
            )}

            <Section title="Getting started">
                <p className="nds-body max-w-measure">{project.start}</p>
                {project.example && <CodeBlock label="Usage example" code={project.example} />}
                {project.notes && <p className="nds-body-sm nds-text-muted max-w-measure">{project.notes}</p>}
            </Section>
        </article>
    );
}
