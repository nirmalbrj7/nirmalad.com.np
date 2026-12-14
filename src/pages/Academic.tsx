import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { courses, institutions, institutionById, type Course } from '@/data/teaching';
import { imageSrc } from '@/data/media';
import { creditText } from '@/components/media/lightboxContext';
import { PageHeader, Row, Section } from '@/components/ui/Page';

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

const fieldClass = 'rounded-md border border-charcoal-300 bg-white px-3 py-2 text-[0.95rem] focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/25';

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
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <h3 className="font-semibold">American University of Afghanistan</h3>
                        <p className="text-sm text-charcoal-600">Adjunct lecturer, teaching online from Halifax</p>
                        <ul className="mt-4 space-y-5">
                            {auafNow.map((c) => (
                                <li key={c.id}>
                                    <p className="text-lg font-semibold leading-snug">{c.title}</p>
                                    <p className="mt-1 text-charcoal-700">{c.description}</p>
                                    <p className="mt-1 text-sm text-charcoal-500">Covers {c.topics.join(', ')}.</p>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm text-charcoal-600">
                            I also taught Fundamentals of Networking and Telecommunications there in Spring 2026.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold">University of the People</h3>
                        <p className="text-sm text-charcoal-600">Volunteer instructor at a tuition-free online university</p>
                        <ul className="mt-4 divide-y divide-rule border-y border-rule">
                            {uopNow.map((c) => (
                                <li key={c.id} className="py-2.5 flex gap-3">
                                    {c.code && <span className="w-16 shrink-0 text-sm text-charcoal-500 tabular-nums">{c.code}</span>}
                                    <span className="font-semibold">{c.title}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm text-charcoal-600">I also work as a teaching assistant at Dalhousie alongside my PhD research.</p>
                    </div>
                </div>
            </Section>

            <Section title="Where I teach">
                <ul>
                    {institutions.map((i) => {
                        const count = courses.filter((c) => c.institution === i.id).length;
                        return (
                            <Row key={i.id} meta={i.period}>
                                <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_11rem]">
                                    <div>
                                        <h3 className="text-lg font-semibold leading-snug">
                                            {i.url ? <a href={i.url} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">{i.name}</a> : i.name}
                                        </h3>
                                        <p className="text-sm text-charcoal-600">{i.role}, {i.mode.toLowerCase()}, {i.location}</p>
                                        <p className="mt-2 text-charcoal-700 max-w-measure">{i.blurb}</p>
                                        <button
                                            onClick={() => { reset(); setInst(i.id); document.getElementById('courses')?.scrollIntoView({ block: 'start' }); }}
                                            className="mt-2 text-sm link"
                                        >
                                            See the {count} {count === 1 ? 'course' : 'courses'}
                                        </button>
                                    </div>
                                    {i.photo && (
                                        <figure className="hidden sm:block">
                                            <img src={imageSrc(i.photo.id, true)} alt={i.photo.alt} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-sm ring-1 ring-rule" />
                                            <figcaption className="mt-1 text-[11px] text-charcoal-500 leading-tight">
                                                Photo: <a href={i.photo.credit.source} target="_blank" rel="noopener noreferrer" className="hover:underline">{creditText(i.photo)}</a>
                                            </figcaption>
                                        </figure>
                                    )}
                                </div>
                            </Row>
                        );
                    })}
                </ul>
            </Section>

            <Section title="All courses" id="courses" note={`${filtered.length} of ${courses.length} shown`}>
                <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-wrap items-end gap-x-4 gap-y-3 pb-6 border-b border-rule">
                    <label className="flex-1 min-w-[12rem]">
                        <span className="block text-sm text-charcoal-600 mb-1">Search</span>
                        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Course, code or topic" className={cn(fieldClass, 'w-full placeholder:text-charcoal-400')} />
                    </label>
                    <label>
                        <span className="block text-sm text-charcoal-600 mb-1">Institution</span>
                        <select value={inst} onChange={(e) => setInst(e.target.value)} className={fieldClass}>
                            <option value="">All</option>
                            {institutions.map((i) => <option key={i.id} value={i.id}>{i.short}</option>)}
                        </select>
                    </label>
                    <label>
                        <span className="block text-sm text-charcoal-600 mb-1">When</span>
                        <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className={fieldClass}>
                            <option value="">Any time</option>
                            <option value="current">Teaching now</option>
                            <option value="past">Finished</option>
                        </select>
                    </label>
                    <label>
                        <span className="block text-sm text-charcoal-600 mb-1">Format</span>
                        <select value={mode} onChange={(e) => setMode(e.target.value as typeof mode)} className={fieldClass}>
                            <option value="">Online and in person</option>
                            <option value="Online">Online</option>
                            <option value="In person">In person</option>
                        </select>
                    </label>
                    {hasFilters && <button type="button" onClick={reset} className="py-2 text-sm link">Clear filters</button>}
                </form>
                <p className="sr-only" aria-live="polite">{filtered.length} courses shown</p>

                {filtered.length === 0 ? (
                    <p className="py-10 text-charcoal-600">
                        No courses match these filters. <button onClick={reset} className="link">Clear the filters</button> to see all {courses.length}.
                    </p>
                ) : (
                    <ul className="pt-6">
                        {filtered.map((c) => <CourseRow key={c.id} course={c} />)}
                    </ul>
                )}
            </Section>

            <Section title="Education">
                <ul>
                    {education.map((e) => (
                        <Row key={e.degree} meta={e.year}>
                            <h3 className="text-lg font-semibold">{e.degree}</h3>
                            <p className="text-sm text-charcoal-600">{e.institution}, {e.location}</p>
                            <p className="mt-1 text-charcoal-700">{e.detail}</p>
                        </Row>
                    ))}
                </ul>
                <p className="mt-6 text-charcoal-700">
                    My PhD research is described on the <Link to="/research" className="link">research page</Link>, and
                    the papers are on the <Link to="/publications" className="link">publications page</Link>.
                </p>
            </Section>

            <Section title="Service and memberships">
                <div className="grid gap-10 md:grid-cols-2">
                    <div>
                        <h3 className="font-semibold">Web chair, ACM SUI and ACM VRST 2025</h3>
                        <p className="text-sm text-charcoal-600">Both held in Montréal in November 2025</p>
                        <ul className="mt-3 space-y-1">
                            <li><a href="https://sui.acm.org/2025/committee-members/index.html" target="_blank" rel="noopener noreferrer" className="link">SUI 2025 committee</a>, Spatial User Interaction, 10 to 11 November</li>
                            <li><a href="https://vrst.acm.org/vrst2025/index.php/committee/" target="_blank" rel="noopener noreferrer" className="link">VRST 2025 committee</a>, Virtual Reality Software and Technology, 12 to 14 November</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold">Memberships and certification</h3>
                        <ul className="mt-3 space-y-1 list-disc pl-5 marker:text-charcoal-400">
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
        <Row meta={<>{c.term}{c.status === 'current' && <span className="block text-coral-600 font-semibold">Teaching now</span>}</>}>
            <details className="group">
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="text-lg font-semibold leading-snug group-hover:text-teal-700">{c.title}</span>
                    <span className="block text-sm text-charcoal-600">
                        {[inst.short, c.code, c.role, c.mode].filter(Boolean).join(', ')}
                    </span>
                    <span className="mt-1 inline-block text-sm text-teal-700 underline underline-offset-2 decoration-teal-600/40">
                        <span className="group-open:hidden">Show details</span>
                        <span className="hidden group-open:inline">Hide details</span>
                    </span>
                </summary>
                <div className="mt-3 max-w-measure space-y-3">
                    <p className="text-charcoal-700">{c.description}</p>
                    <p className="text-sm text-charcoal-600"><span className="font-semibold text-ink">Level:</span> {c.level}. <span className="font-semibold text-ink">Topics:</span> {c.topics.join(', ')}.</p>
                    <div>
                        <p className="text-sm font-semibold">What I did</p>
                        <ul className="mt-1 list-disc pl-5 text-sm text-charcoal-700 space-y-1 marker:text-charcoal-400">
                            {c.responsibilities.map((r) => <li key={r}>{r}</li>)}
                        </ul>
                    </div>
                </div>
            </details>
        </Row>
    );
}
