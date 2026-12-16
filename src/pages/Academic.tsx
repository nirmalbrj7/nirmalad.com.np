import { useMemo, useState } from 'react';
import { Accordion, AccordionItem, Badge, Button, Card, CardBody, EmptyState, Figure, List, ListItem, Select, TextField } from '@nirmal/design-system-react';
import { Anchor, Link } from '@/components/ds/links';
import { courses, institutions, institutionById, type Course } from '@/data/teaching';
import { imageSrc } from '@/data/media';
import { creditText } from '@/components/media/lightboxContext';
import { PageHeader, Row, Rows, Section } from '@/components/ui/Page';

const education = [
    {
        degree: 'PhD in Computer Science',
        institution: 'Dalhousie University',
        location: 'Halifax, Canada',
        year: 'In progress',
        detail: 'Immersive AR narratives, spatial analysis and how people interact with space. Supervised by Dr. Derek Reilly in the GEM Lab.',
    },
    {
        degree: 'MSc in Information Technology',
        institution: 'The British College, Leeds Beckett University',
        location: 'Kathmandu, Nepal',
        year: '2022',
        detail: 'Thesis: Artificial Intelligence-based System Architecture for Flood Forecasting.',
    },
    {
        degree: 'BSc (Hons) in Computing',
        institution: 'Islington College, London Metropolitan University',
        location: 'Kathmandu, Nepal',
        year: '2016',
        detail: 'Final project: Transport Management System with Driver\'s Android Tracking.',
    },
];

const memberships = [
    'Canadian Information Processing Society (CIPS)',
    'International Association of Engineers (IAENG)',
    'Information Technology Professionals Association (ITPA)',
    'Project Management Professional (PMP), PMI',
];

export default function Academic() {
    const [query, setQuery] = useState('');
    const [inst, setInst] = useState('');
    const [status, setStatus] = useState<'' | 'current' | 'past'>('');
    const [mode, setMode] = useState<'' | 'Online' | 'In person'>('');

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return courses
            .filter((c) => (!inst || c.institution === inst) && (!status || c.status === status) && (!mode || c.mode === mode))
            .filter((c) => !q || [c.title, c.code ?? '', c.description, ...c.topics].join(' ').toLowerCase().includes(q))
            .sort((a, b) => b.sortKey.localeCompare(a.sortKey));
    }, [query, inst, status, mode]);

    const current = courses.filter((c) => c.status === 'current');
    const auafNow = current.filter((c) => c.institution === 'auaf');
    const uopNow = current.filter((c) => c.institution === 'uopeople');
    const hasFilters = Boolean(query || inst || status || mode);
    const reset = () => { setQuery(''); setInst(''); setStatus(''); setMode(''); };

    return (
        <>
            <PageHeader title="Teaching">
                <p>
                    I teach programming, web development, networking, AI and HCI. Right now that is as an adjunct
                    lecturer at the American University of Afghanistan and a volunteer instructor at University of the
                    People, both online, alongside my PhD at Dalhousie University in Halifax.
                </p>
            </PageHeader>

            <Section title="This term" note={auafNow[0]?.term}>
                <div className="grid gap-6 lg:grid-cols-2">
                    <Card><CardBody className="gap-4">
                        <div>
                            <h3 className="nds-h4">American University of Afghanistan</h3>
                            <p className="nds-body-sm nds-text-muted">Adjunct lecturer, teaching online from Halifax</p>
                        </div>
                        <ul className="flex flex-col gap-5">
                            {auafNow.map((c) => (
                                <li key={c.id} className="flex flex-col gap-1">
                                    <p className="nds-body font-bold">{c.title}</p>
                                    <p>{c.description}</p>
                                    <p className="nds-body-sm nds-text-muted">Covers {c.topics.join(', ')}.</p>
                                </li>
                            ))}
                        </ul>
                        <p className="nds-body-sm nds-text-muted">
                            I also taught Fundamentals of Networking and Telecommunications there in Spring 2026.
                        </p>
                    </CardBody></Card>
                    <Card><CardBody className="gap-4">
                        <div>
                            <h3 className="nds-h4">University of the People</h3>
                            <p className="nds-body-sm nds-text-muted">Volunteer instructor at a tuition-free online university</p>
                        </div>
                        <List>
                            {uopNow.map((c) => (
                                <ListItem key={c.id} title={c.title} lead={c.code ? <span className="nds-caption nds-text-muted site-code">{c.code}</span> : undefined} />
                            ))}
                        </List>
                        <p className="nds-body-sm nds-text-muted">I also work as a teaching assistant at Dalhousie alongside my PhD research.</p>
                    </CardBody></Card>
                </div>
            </Section>

            <Section title="Where I teach">
                <Rows>
                    {institutions.map((i) => {
                        const count = courses.filter((c) => c.institution === i.id).length;
                        return (
                            <Row key={i.id} meta={i.period}>
                                <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_11rem]">
                                    <div className="flex flex-col gap-2 items-start">
                                        <h3 className="nds-entry__title">
                                            {i.url ? <Anchor href={i.url}>{i.name}</Anchor> : i.name}
                                        </h3>
                                        <p className="nds-entry__sub">{i.role}, {i.mode.toLowerCase()}, {i.location}</p>
                                        <p className="max-w-measure">{i.blurb}</p>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="-ml-3"
                                            iconEnd="arrow-down"
                                            onClick={() => { reset(); setInst(i.id); document.getElementById('courses')?.scrollIntoView({ block: 'start' }); }}
                                        >
                                            See the {count} {count === 1 ? 'course' : 'courses'}
                                        </Button>
                                    </div>
                                    {i.photo && (
                                        <Figure
                                            className="hidden sm:flex"
                                            src={imageSrc(i.photo.id, true)}
                                            alt={i.photo.alt}
                                            ratio="4 / 3"
                                            credit={<>Photo: <Anchor href={i.photo.credit.source}>{creditText(i.photo)}</Anchor></>}
                                        />
                                    )}
                                </div>
                            </Row>
                        );
                    })}
                </Rows>
            </Section>

            <Section title="All courses" id="courses" note={`${filtered.length} of ${courses.length} shown`}>
                <form role="search" aria-label="Courses" onSubmit={(e) => e.preventDefault()} className="site-filters">
                    <TextField
                        className="site-filters__search"
                        type="search"
                        icon="search"
                        label="Search"
                        value={query}
                        onChange={(v) => setQuery(v)}
                        placeholder="Course, code or topic"
                    />
                    <Select
                        label="Institution"
                        value={inst}
                        onChange={(v) => setInst(v)}
                        options={[{ value: '', label: 'All' }, ...institutions.map((i) => ({ value: i.id, label: i.short }))]}
                    />
                    <Select
                        label="When"
                        value={status}
                        onChange={(v) => setStatus(v as typeof status)}
                        options={[{ value: '', label: 'Any time' }, { value: 'current', label: 'Teaching now' }, { value: 'past', label: 'Finished' }]}
                    />
                    <Select
                        label="Format"
                        value={mode}
                        onChange={(v) => setMode(v as typeof mode)}
                        options={[{ value: '', label: 'Online and in person' }, 'Online', 'In person']}
                    />
                    {hasFilters && <Button variant="ghost" iconStart="close" onClick={reset}>Clear filters</Button>}
                </form>
                <p className="nds-visually-hidden" aria-live="polite">{filtered.length} courses shown</p>

                {filtered.length === 0 ? (
                    <EmptyState
                        title="No courses match these filters"
                        actions={<Button variant="secondary" onClick={reset}>Clear the filters</Button>}
                    >
                        Clear the filters to see all {courses.length} courses.
                    </EmptyState>
                ) : (
                    <Accordion>
                        {filtered.map((c) => <CourseRow key={c.id} course={c} />)}
                    </Accordion>
                )}
            </Section>

            <Section title="Education">
                <Rows>
                    {education.map((e) => (
                        <Row key={e.degree} meta={e.year} title={e.degree} sub={`${e.institution}, ${e.location}`}>
                            <p>{e.detail}</p>
                        </Row>
                    ))}
                </Rows>
                <p>
                    My PhD research is described on the <Link href="/research">research page</Link>, and
                    the papers are on the <Link href="/publications">publications page</Link>.
                </p>
            </Section>

            <Section title="Service and memberships">
                <div className="grid gap-10 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                        <h3 className="nds-h4">Web chair, ACM SUI and ACM VRST 2025</h3>
                        <p className="nds-body-sm nds-text-muted">Both held in Montréal in November 2025</p>
                        <ul className="flex flex-col gap-1">
                            <li><Link href="https://sui.acm.org/2025/committee-members/index.html">SUI 2025 committee</Link>, Spatial User Interaction, 10 to 11 November</li>
                            <li><Link href="https://vrst.acm.org/vrst2025/index.php/committee/">VRST 2025 committee</Link>, Virtual Reality Software and Technology, 12 to 14 November</li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="nds-h4">Memberships and certification</h3>
                        <ul className="site-bullets site-bullets--body">
                            {memberships.map((m) => <li key={m}>{m}</li>)}
                        </ul>
                    </div>
                </div>
            </Section>
        </>
    );
}

function CourseRow({ course: c }: { course: Course }) {
    const inst = institutionById[c.institution];
    return (
        <AccordionItem
            title={
                <span className="site-course">
                    <span className="site-course__title">
                        {c.title}
                        {c.status === 'current' && <Badge tone="success" className="ml-2 align-middle">Teaching now</Badge>}
                    </span>
                    <span className="site-course__meta">{[c.term, inst.short, c.code, c.role, c.mode].filter(Boolean).join(', ')}</span>
                </span>
            }
        >
            <div className="max-w-measure flex flex-col gap-3">
                <p>{c.description}</p>
                <p className="nds-body-sm nds-text-muted"><strong className="text-text">Level:</strong> {c.level}. <strong className="text-text">Topics:</strong> {c.topics.join(', ')}.</p>
                <div>
                    <p className="nds-body-sm font-bold">What I did</p>
                    <ul className="site-bullets">
                        {c.responsibilities.map((r) => <li key={r}>{r}</li>)}
                    </ul>
                </div>
            </div>
        </AccordionItem>
    );
}
