import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CommandPalette as DsCommandPalette, type CommandGroup, type CommandItem } from '@nirmal/design-system-react';
import { allProjects } from '@/data/projects';
import { publications } from '@/data/publications';
import { links, formatLinkDate } from '@/data/links';
import { courses, institutionById } from '@/data/teaching';

export const OPEN_PALETTE_EVENT = 'open-command-palette';

type Group = 'Pages' | 'Case studies' | 'Projects' | 'Teaching' | 'Publications' | 'Press and links';

interface Entry {
    id: string;
    group: Group;
    title: string;
    subtitle?: string;
    haystack: string;
    to?: string;
    href?: string;
}

const pages: [string, string, string][] = [
    ['Home', '/', 'Who I am and what I work on'],
    ['Research', '/research', 'PhD research and earlier projects'],
    ['Projects', '/projects', 'Build Change software and programmes'],
    ['Open source', '/open-source', 'Browser extensions, npm package, Spatial OS'],
    ['Publications', '/publications', 'Papers, citations, BibTeX'],
    ['Awards and service', '/recognition', 'Call for Code, conference service, certification'],
    ['Teaching', '/academic', 'Courses at AUAF, Dalhousie and UoPeople'],
    ['Writing', '/blog', 'Articles'],
    ['CV', '/cv', 'Experience and education'],
    ['Contact', '/contact', 'Email and profiles'],
];

const caseStudies: [string, string, string][] = [
    ['ar-narratives', 'Locative AR narratives', 'HoloLens 2, ICIDS 2025, 48 participants'],
    ['pd3r', 'PD3R', 'Retrofit assessment from photos, second place in Call for Code 2018'],
    ['isac-simo', 'ISAC-SIMO', 'Construction quality checks with machine learning, Linux Foundation'],
    ['bctap', 'BCtap', 'Housing programme platform used in 26+ countries'],
];

function buildIndex(): Entry[] {
    return [
        ...pages.map(([title, to, subtitle]) => ({ id: `page-${to}`, group: 'Pages' as const, title, subtitle, to, haystack: `${title} ${subtitle}` })),
        ...caseStudies.map(([id, title, subtitle]) => ({ id: `case-${id}`, group: 'Case studies' as const, title, subtitle, to: `/research/${id}`, haystack: `${title} ${subtitle}` })),
        ...allProjects.map((p) => ({
            id: `project-${p.id}`,
            group: 'Projects' as const,
            title: p.title,
            subtitle: `${p.role}, ${p.location}, ${p.period}`,
            to: p.caseStudy ? `/research/${p.caseStudy}` : '/projects',
            haystack: [p.title, p.role, p.location, p.desc, ...p.tags, ...p.countries].join(' '),
        })),
        ...publications.map((p) => ({
            id: `pub-${p.id}`,
            group: 'Publications' as const,
            title: p.title,
            subtitle: `${p.venue}, ${p.year}`,
            href: p.doi ? `https://doi.org/${p.doi}` : undefined,
            to: p.doi ? undefined : '/publications',
            haystack: [p.title, p.venue, p.abstract, ...p.authors].join(' '),
        })),
        ...courses.map((c) => ({
            id: `course-${c.id}`,
            group: 'Teaching' as const,
            title: c.title,
            subtitle: `${institutionById[c.institution].short}${c.code ? ` ${c.code}` : ''}, ${c.term}, ${c.role}`,
            to: '/academic',
            haystack: [c.title, c.code ?? '', c.description, ...c.topics, institutionById[c.institution].name].join(' '),
        })),
        ...links.map((l) => ({
            id: `link-${l.id}`,
            group: 'Press and links' as const,
            title: l.title,
            subtitle: [l.publisher, formatLinkDate(l.date)].filter(Boolean).join(', '),
            href: l.url,
            haystack: [l.title, l.publisher, l.summary, ...l.highlights].join(' '),
        })),
    ];
}

// Prefer on-site destinations over outbound links when matches are otherwise equal.
const groupWeight: Record<Group, number> = { Pages: 3, 'Case studies': 3, Projects: 2, Teaching: 2, Publications: 1, 'Press and links': 0 };

function search(index: Entry[], query: string): Entry[] {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return index.filter((e) => e.group === 'Pages' || e.group === 'Case studies');
    const scored = index
        .map((e) => {
            const hay = e.haystack.toLowerCase();
            const title = e.title.toLowerCase();
            if (!tokens.every((t) => hay.includes(t))) return null;
            const score = groupWeight[e.group] + tokens.reduce((s, t) => s + (title.startsWith(t) ? 6 : title.includes(t) ? 3 : 1), 0);
            return { e, score };
        })
        .filter((x): x is { e: Entry; score: number } => x !== null)
        .sort((a, b) => b.score - a.score)
        .slice(0, 24);

    // Keep each group contiguous, ordering groups by their best match.
    const groups = new Map<Group, Entry[]>();
    for (const { e } of scored) groups.set(e.group, [...(groups.get(e.group) ?? []), e]);
    return [...groups.values()].flat();
}

const groupIcon: Record<Group, string> = {
    Pages: 'file',
    'Case studies': 'book',
    Projects: 'folder',
    Teaching: 'notebook',
    Publications: 'quote',
    'Press and links': 'external',
};

/** Site search in the design system's CommandPalette. Ctrl or Cmd+K, or /, opens it. */
export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const index = useMemo(buildIndex, []);
    const results = useMemo(() => search(index, query), [index, query]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            const typing = target.closest('input, textarea, select, [contenteditable="true"]');
            if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
                e.preventDefault();
                setOpen((o) => !o);
            }
        };
        const onOpen = () => setOpen(true);
        window.addEventListener('keydown', onKey);
        window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
        return () => {
            window.removeEventListener('keydown', onKey);
            window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
        };
    }, []);

    useEffect(() => {
        if (open) setQuery('');
    }, [open]);

    const byId = useMemo(() => new Map(index.map((e) => [e.id, e])), [index]);

    // Results come back with each group already contiguous.
    const groups: CommandGroup[] = [];
    for (const e of results) {
        let g = groups[groups.length - 1];
        if (!g || g.label !== e.group) {
            g = { label: e.group, items: [] };
            groups.push(g);
        }
        g.items.push({
            id: e.id,
            title: e.title,
            sub: e.href ? [e.subtitle, 'opens in a new tab'].filter(Boolean).join(', ') : e.subtitle,
            icon: groupIcon[e.group],
            href: e.href,
        });
    }

    const choose = (item: CommandItem) => {
        const entry = byId.get(item.id);
        setOpen(false);
        if (!entry) return;
        if (entry.href) window.open(entry.href, '_blank', 'noopener,noreferrer');
        else if (entry.to) navigate(entry.to);
    };

    return (
        <DsCommandPalette
            open={open}
            onClose={() => setOpen(false)}
            label="Search the site"
            inputLabel="Search the site"
            placeholder="Projects, courses, papers"
            query={query}
            onQueryChange={setQuery}
            groups={groups}
            onSelect={choose}
            emptyText={<>Nothing on the site matches “{query}”. Try a shorter word.</>}
        />
    );
}
