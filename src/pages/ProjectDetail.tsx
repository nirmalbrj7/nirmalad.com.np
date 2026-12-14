import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import catalog from '@/data/openSourceProjects.json';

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
        <article className="mx-auto min-h-screen max-w-6xl px-4 pb-20 pt-28 sm:px-8 sm:pt-36">
            <Link to="/open-source" className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"><ArrowLeft aria-hidden="true" size={17} /> Open-source projects</Link>
            <header className="mt-5 max-w-3xl">
                <p className="font-semibold text-teal-800">{project.kind}</p>
                <h1 className="mt-2 break-words font-display text-4xl font-bold tracking-tight text-charcoal-900 sm:text-6xl">{project.name}</h1>
                <p className="mt-4 text-lg leading-relaxed text-charcoal-700">{project.summary}</p>
                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2 text-sm text-charcoal-800">
                    {project.stack.map(tech => <li key={tech} className="rounded-md border border-sand-200 bg-sand-50 px-2.5 py-1">{tech}</li>)}
                </ul>
                {(project.links.length > 0 || project.privacyUrl) && (
                    <ul aria-label="Project links" className="mt-5 flex flex-wrap gap-2">
                        {project.links.map(([label, url], index) => (
                            <li key={url}>
                                <a href={url} className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${index === 0 ? 'border-teal-800 bg-teal-800 text-white hover:bg-teal-900' : 'border-sand-300 text-teal-800 hover:bg-sand-100'}`}>
                                    {label}{url.startsWith('https://') && <ArrowUpRight size={15} aria-hidden="true" />}
                                </a>
                            </li>
                        ))}
                        {project.privacyUrl && <li><a href={project.privacyUrl} className="inline-flex min-h-11 items-center rounded-lg border border-sand-300 px-3 text-sm font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">Privacy policy</a></li>}
                    </ul>
                )}
            </header>
            {project.media?.length ? (
                <section className="mt-10" aria-labelledby="project-gallery">
                    <h2 id="project-gallery" className="mb-4 font-display text-2xl font-bold text-charcoal-900">Project gallery</h2>
                    <div className={`grid gap-5 ${project.media.length > 1 ? 'md:grid-cols-2' : ''}`}>
                        {project.media.map(item => (
                            <figure key={item.src} className="overflow-hidden rounded-xl border border-sand-200 bg-white">
                                <a href={item.src} aria-label={`View full-size image: ${item.alt}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700">
                                    <img src={item.src} alt={item.alt} loading="lazy" className="mx-auto max-h-[34rem] w-full object-contain" />
                                </a>
                                <figcaption className="p-3 text-sm leading-relaxed text-charcoal-700">{item.alt}.{item.credit && <> Credit: {item.credit}.</>}</figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            ) : null}
            <div className="mt-10 grid gap-5 md:grid-cols-2">
                {project.useCases.length > 0 && (
                    <section className="min-w-0 rounded-xl border border-sand-200 p-5" aria-labelledby="project-use">
                        <h2 id="project-use" className="font-display text-2xl font-bold text-charcoal-900">What it does</h2>
                        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-charcoal-700">
                            {project.useCases.map(item => <li key={item}>{item}</li>)}
                        </ul>
                    </section>
                )}
                <section className="min-w-0 rounded-xl border border-sand-200 p-5" aria-labelledby="project-start">
                    <h2 id="project-start" className="font-display text-2xl font-bold text-charcoal-900">Getting started</h2>
                    <p className="mt-3 leading-relaxed text-charcoal-700">{project.start}</p>
                    {project.example && <pre className="mt-3 max-w-full overflow-auto rounded-lg bg-charcoal-900 p-4 text-sm leading-relaxed text-white" tabIndex={0} aria-label="Usage example"><code>{project.example}</code></pre>}
                </section>
            </div>
            {project.notes && <p className="mt-5 max-w-3xl text-sm leading-relaxed text-charcoal-700">{project.notes}</p>}
        </article>
    );
}
