import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { imageSrc } from '@/data/media';

const projects = {
    blanktab: {
        name: 'BlankTab',
        summary: 'Turn each new tab into a dashboard for the things you check every day.',
        image: 'product-blanktab' as const,
        features: [
            ['Make it yours', 'Arrange and resize widgets, and pick a theme or follow your system appearance.'],
            ['Plan your day', 'Keep a task list, jot down notes, count down to a deadline or compare time zones.'],
            ['Check what you need', 'See the Nepali calendar and local weather, or open your inbox without giving BlankTab access to your mail.'],
        ],
        links: [
            ['Chrome Web Store', 'https://chromewebstore.google.com/detail/blanktab/ckipjiilanlihnifdiffadaclhiblkog'],
            ['Microsoft Edge Add-ons', 'https://microsoftedge.microsoft.com/addons/detail/blanktab/lfjaoeebkgmdhjpijbnikccjimmmagmd'],
            ['Source on GitHub', 'https://github.com/nirmalbrj7/BlankTab'],
        ],
        privacyUrl: '/projects/blanktab/privacy/',
    },
};

export default function ProjectDetail() {
    const { projectId } = useParams();
    const project = projectId && Object.prototype.hasOwnProperty.call(projects, projectId) ? projects[projectId as keyof typeof projects] : undefined;

    useEffect(() => {
        if (!project) return;
        const previousTitle = document.title;
        document.title = `${project.name} | Nirmal Adhikari`;
        return () => { document.title = previousTitle; };
    }, [project]);

    if (!project) return <Navigate to="/open-source" replace />;

    return (
        <article className="mx-auto max-w-5xl px-5 pb-16 pt-28 sm:px-8 sm:pt-36">
            <Link to="/open-source" className="text-sm font-semibold text-teal-800 underline underline-offset-4">Open-source projects</Link>
            <header className="mb-8 mt-6">
                <p className="mb-2 text-sm font-semibold text-teal-800">Chrome and Edge extension · Open source</p>
                <h1 className="font-display text-5xl font-bold tracking-tight text-charcoal-900">{project.name}</h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal-700">{project.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                    {project.links.map(([label, url]) => <li key={url}><a href={url} className="inline-flex min-h-11 items-center rounded-xl border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50">{label}</a></li>)}
                    <li><a href={project.privacyUrl} className="inline-flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold text-teal-800 underline underline-offset-4">Privacy policy</a></li>
                </ul>
            </header>
            <img src={imageSrc(project.image)} alt={`${project.name} new-tab dashboard`} className="w-full rounded-2xl border border-sand-200 bg-white" />
            <section className="mt-10" aria-labelledby="features-heading">
                <h2 id="features-heading" className="mb-4 font-display text-2xl font-bold text-charcoal-900">What you can do</h2>
                <ul className="grid gap-4 md:grid-cols-3">
                    {project.features.map(([heading, copy]) => <li key={heading} className="rounded-2xl border border-sand-200 bg-white p-5"><h3 className="font-semibold text-charcoal-900">{heading}</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-700">{copy}</p></li>)}
                </ul>
                <p className="mt-5 text-sm text-charcoal-700">Features listed here describe source version 1.1.0. Check your browser’s store listing for its currently available version.</p>
            </section>
        </article>
    );
}
