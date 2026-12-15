import { List, ListItem } from '@nirmal/design-system-react';
import { imageSrc } from '@/data/media';
import { researchProjects } from '@/data/research';
import { Anchor, Link } from '@/components/ds/links';
import { Award, Facts, PageHeader, Row, Rows, Section } from '@/components/ui/Page';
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
                <Rows>
                    {earlier.map((p) => (
                        <Row key={p.id} meta={p.period}>
                            <ProjectEntry project={p} />
                        </Row>
                    ))}
                </Rows>
            </Section>

            <Section title="Code" note={<Link href="/open-source">Browser tools and packages</Link>}>
                <List>
                    {code.map((c) => (
                        <ListItem key={c.name} title={<Anchor href={c.href} className="site-title-link">{c.name} on GitHub</Anchor>} sub={c.text} />
                    ))}
                </List>
            </Section>
        </>
    );
}

function ProjectEntry({ project: p, large }: { project: (typeof researchProjects)[number]; large?: boolean }) {
    const href = `/research/${p.id}`;
    return (
        <article className={cn('grid gap-5', large ? 'lg:grid-cols-[minmax(0,1fr)_22rem]' : 'md:grid-cols-[minmax(0,1fr)_11rem]')}>
            <div className="flex flex-col gap-3">
                <h3 className={large ? 'nds-h3' : 'nds-h4'}>
                    <Anchor href={href} className="site-title-link">{p.title}</Anchor>
                </h3>
                <p className="nds-body-sm nds-text-muted">
                    {p.organization}, {p.location}{large && `, ${p.period}`}
                </p>
                <p className="prose-body max-w-measure">{p.summary}</p>
                {p.award && <Award>{p.award}</Award>}
                <Facts items={p.facts} />
                <p>
                    <Link href={href} standalone>Read about {p.title}</Link>
                </p>
            </div>
            <a href={href} tabIndex={-1} aria-hidden="true" className="nds-figure__media site-thumb" style={{ ['--nds-figure-ratio' as string]: '4 / 3' }}>
                <img
                    src={imageSrc(p.image, !large)}
                    alt=""
                    loading="lazy"
                    className={p.imageFit === 'contain' ? 'site-thumb--contain' : undefined}
                />
            </a>
        </article>
    );
}
