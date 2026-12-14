import { Link } from 'react-router-dom';
import { imageSrc } from '@/data/media';
import { researchProjects } from '@/data/research';
import { Facts, PageHeader, Row, Section } from '@/components/ui/Page';
import { cn } from '@/lib/utils';

const current = researchProjects.filter((p) => p.current);
const earlier = researchProjects.filter((p) => !p.current);

const code = [
    {
        name: 'ISAC-SIMO',
        text: 'Construction quality checks from phone photos: rebar shape, texture and spacing, wall bond and mortar joints. Python, Django and React Native.',
        href: 'https://github.com/ISAC-SIMO/ISAC-SIMO',
    },
    {
        name: 'PD3R',
        text: 'Retrofit-eligibility model trained on synthetic images generated from building models, with a Laravel API and a mobile client.',
        href: 'https://github.com/Call-for-Code/PD3R',
    },
];

export default function Research() {
    return (
        <>
            <PageHeader title="Research">
                <p>
                    My PhD research at Dalhousie University is about stories that belong to a place: augmented
                    reality narratives built from what people experienced in a building, then shown in that
                    building or adapted to a new one.
                </p>
                <p>
                    Before the PhD, from 2017 to 2023, I worked at Build Change on software for rebuilding safer
                    houses after earthquakes and hurricanes. The projects below link to longer write-ups.
                </p>
            </PageHeader>

            <Section title="Current">
                {current.map((p) => <ProjectEntry key={p.id} project={p} large />)}
            </Section>

            <Section title="Earlier projects" note="At Build Change, 2018 to 2024">
                <ul>
                    {earlier.map((p) => (
                        <Row key={p.id} meta={p.period}>
                            <ProjectEntry project={p} />
                        </Row>
                    ))}
                </ul>
            </Section>

            <Section title="Code" note={<Link to="/open-source" className="link">Browser tools and packages</Link>}>
                <ul className="space-y-5">
                    {code.map((c) => (
                        <li key={c.name}>
                            <a href={c.href} target="_blank" rel="noopener noreferrer" className="font-semibold link">{c.name} on GitHub</a>
                            <p className="mt-1 text-charcoal-600 max-w-measure">{c.text}</p>
                        </li>
                    ))}
                </ul>
            </Section>
        </>
    );
}

function ProjectEntry({ project: p, large }: { project: (typeof researchProjects)[number]; large?: boolean }) {
    return (
        <article className={cn('grid gap-5', large ? 'lg:grid-cols-[minmax(0,1fr)_22rem]' : 'md:grid-cols-[minmax(0,1fr)_11rem]')}>
            <div>
                <h3 className={cn('font-semibold tracking-tight', large ? 'text-2xl' : 'text-xl')}>
                    <Link to={`/research/${p.id}`} className="hover:text-teal-700">{p.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-charcoal-500">
                    {p.organization}, {p.location}{large && `, ${p.period}`}
                </p>
                <p className="mt-3 prose-body max-w-measure">{p.summary}</p>
                {p.award && <p className="mt-2 text-sm font-semibold text-coral-600">{p.award}</p>}
                <Facts items={p.facts} className="mt-4" />
                <p className="mt-4">
                    <Link to={`/research/${p.id}`} className="link text-sm font-semibold">
                        Read about {p.title}
                    </Link>
                </p>
            </div>
            <Link to={`/research/${p.id}`} tabIndex={-1} aria-hidden="true" className="block">
                <img
                    src={imageSrc(p.image, !large)}
                    alt=""
                    loading="lazy"
                    className={cn(
                        'w-full rounded-sm border border-rule bg-white',
                        large ? 'aspect-[4/3]' : 'aspect-[4/3]',
                        p.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover',
                    )}
                />
            </Link>
        </article>
    );
}
