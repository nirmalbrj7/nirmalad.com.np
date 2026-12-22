import { useEffect, useState } from 'react';
import { Badge, Figure, List, ListItem, Skeleton } from '@nirmal/design-system-react';
import { Anchor, ButtonLink, Link } from '@/components/ds/links';
import { imageSrc } from '@/data/media';
import { useLightbox, type LightboxItem } from '@/components/media/lightboxContext';
import RelatedLinks from '@/components/media/RelatedLinks';
import { PageHeader, Row, Rows, Section, Facts } from '@/components/ui/Page';

interface Tool {
    id: string;
    name: string;
    description: string;
    fullDescription: string;
    tags: string[];
    links: { label: string; url: string; primary?: boolean }[];
    stats: { label: string; value: string }[];
    year: string;
    status: 'active' | 'beta' | 'coming-soon';
    /** Product image in /public/images */
    image?: string;
}

const tools: Tool[] = [
    {
        id: 'nirmal-design-system',
        name: 'Nirmal Design System',
        description: 'Reusable web components and design tokens',
        fullDescription: 'The component library behind this portfolio and QuikToolbox. Try five themes and four appearance modes, with examples for HTML, React, Vue and Angular.',
        tags: ['design system', 'web components', 'design tokens'],
        links: [
            { label: 'Live playground', url: 'https://design-system.nirmalad.com.np/', primary: true },
            { label: 'GitHub', url: 'https://github.com/nirmalbrj7/NirmalDesignSystem' },
        ],
        stats: [
            { label: 'Themes', value: '5' },
            { label: 'Appearance modes', value: '4' },
        ],
        year: '2026',
        status: 'active',
        image: 'product-nirmal-design-system',
    },
    {
        id: 'quiktoolbox',
        name: 'QuikToolbox',
        description: 'Small web tools for everyday file and data jobs',
        fullDescription: 'Edit PDFs, convert images, look up time zones and work with developer formats. Many of the tools run in the browser; lookups that need the network contact outside services.',
        tags: ['web utilities', 'in-browser processing'],
        links: [{ label: 'Visit quiktoolbox.com', url: 'https://quiktoolbox.com', primary: true }],
        stats: [
            { label: 'Format', value: 'Web app' },
            { label: 'Processing', value: 'In-browser' },
        ],
        year: '2022',
        status: 'active',
        image: 'product-quiktoolbox',
    },
    {
        id: 'spatialos',
        name: 'Spatial OS',
        description: 'Open-source platform for shared, persistent AR',
        fullDescription: 'An open-source spatial computing platform for AR/MR: persistent spatial anchors, multi-user presence and role-based access, with a core API, admin dashboard, CLI and SDKs for Unity, Unreal, Web, React Native, Flutter and Swift.',
        tags: ['spatial computing', 'AR and MR', 'SDKs'],
        links: [
            { label: 'GitHub Org', url: 'https://github.com/SpatialOS-Platform', primary: true },
            { label: 'Documentation', url: 'https://docs.spatial-os.org' },
            { label: 'Unity SDK', url: 'https://github.com/SpatialOS-Platform/spatial-os-unity' },
        ],
        stats: [
            { label: 'SDKs', value: '6' },
            { label: 'Repos', value: '10' },
        ],
        year: '2025',
        status: 'active',
        image: 'product-spatialos',
    },
    {
        id: 'nepali-date',
        name: 'Nepali Date Engine',
        description: 'Converts dates between Bikram Sambat and the Gregorian calendar',
        fullDescription: 'A standalone, zero-dependency TypeScript engine for Bikram Sambat to Gregorian conversion (and back) with Panchang details and festival data, covering 1970–2090 BS. Also served as a public web API on Cloudflare Workers.',
        tags: ['TypeScript', 'npm', 'localisation'],
        links: [
            { label: 'npm', url: 'https://www.npmjs.com/package/nepali-date-engine', primary: true },
            { label: 'GitHub', url: 'https://github.com/nirmalbrj7/nepali-date-engine' },
            { label: 'Web API', url: 'https://nepalidate.quiktoolbox.com' },
        ],
        stats: [
            { label: 'Coverage', value: '1970–2090 BS' },
        ],
        year: '2026',
        status: 'active',
    },
    {
        id: 'blanktab',
        name: 'BlankTab',
        description: 'New-tab page with to-dos, notes and a clock',
        fullDescription: 'Replaces the browser\'s new tab with a page of widgets: to-dos, notes, a clock, quick links, reminders, weather, the Nepali date and a daily quote. Settings are kept in browser storage, and some can sync. The online widgets fetch data from named providers.',
        tags: ['browser extension', 'local storage'],
        links: [
            { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/blanktab/ckipjiilanlihnifdiffadaclhiblkog', primary: true },
            { label: 'Edge Add-ons', url: 'https://microsoftedge.microsoft.com/addons/detail/blanktab/lfjaoeebkgmdhjpijbnikccjimmmagmd' },
            { label: 'GitHub', url: 'https://github.com/nirmalbrj7/BlankTab' },
        ],
        stats: [
            { label: 'Source version', value: '1.1.0' },
            { label: 'Stores', value: 'Chrome, Edge' },
        ],
        year: '2026',
        status: 'active',
        image: 'product-blanktab',
    },
    {
        id: 'cleantabs',
        name: 'CleanTabs',
        description: 'Tab manager for Chrome',
        fullDescription: 'Finds duplicate tabs, groups tabs by site, puts tabs you have not used for a while to sleep, and saves sessions so you can reopen them later.',
        tags: ['browser extension'],
        links: [
            { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/cleantabs/cebidodphgbaklhiiggjkbjnadnffcfg', primary: true },
            { label: 'GitHub', url: 'https://github.com/nirmalbrj7/cleantabs' },
        ],
        stats: [
            { label: 'Version', value: '1.0.0' },
            { label: 'Store', value: 'Chrome' },
        ],
        year: '2026',
        status: 'active',
        image: 'product-cleantabs',
    },
    {
        id: 'easyapply',
        name: 'EasyApplyFill',
        description: 'Fills job applications from a saved profile',
        fullDescription: 'A browser extension concept for reusing saved profile details when filling job applications. A public release is not verified.',
        tags: ['browser extension'],
        links: [],
        stats: [{ label: 'Status', value: 'In development' }],
        year: '2026',
        status: 'coming-soon',
    },
];

const contributions = [
    {
        name: 'PD3R',
        org: 'Call for Code, hosted by the Linux Foundation',
        role: 'First-listed author',
        desc: 'A model trained on synthetic images generated from BIM that tells whether a damaged house can be retrofitted. Second place in Call for Code 2018.',
        url: 'https://github.com/Call-for-Code/PD3R',
        links: ['github-pd3r', 'prnewswire-cfc2018'],
    },
    {
        name: 'ISAC-SIMO',
        org: 'Hosted by the Linux Foundation',
        role: 'Contributor to the core, the Django backend and the React Native app',
        desc: 'Checks construction quality from phone photos using machine learning and image processing.',
        url: 'https://github.com/ISAC-SIMO/ISAC-SIMO',
        links: ['github-isac-simo', 'lf-isac-simo'],
    },
];

const experiments = [
    { name: 'Hololens2-HandInteraction', desc: 'Hand-tracking interaction studies on HoloLens 2 (Unity, MRTK).', lang: 'C#', url: 'https://github.com/nirmalbrj7/Hololens2-HandInteraction' },
    { name: 'hololens-PullPush', desc: 'Pulling and pushing objects by hand on HoloLens 2.', lang: 'Unity', url: 'https://github.com/nirmalbrj7/hololens-PullPush' },
    { name: 'Hololens-QR-Read', desc: 'QR code reading on HoloLens with Unity 2019 and MRTK 2.5.1.', lang: 'C#', url: 'https://github.com/nirmalbrj7/Hololens-QR-Read' },
    { name: 'EasySharedSpace', desc: 'A simple shared multiplayer space for Unity.', lang: 'C#', url: 'https://github.com/nirmalbrj7/EasySharedSpace' },
    { name: 'clipboard-intelligence', desc: 'Planned clipboard organizer for Chrome and Edge.', lang: 'JS', url: 'https://github.com/nirmalbrj7/clipboard-intelligence' },
    { name: 'daily-quotes', desc: 'Planned static daily-quote library for JavaScript and TypeScript.', lang: 'TS', url: 'https://github.com/nirmalbrj7/daily-quotes' },
];

interface Repo { name: string; description: string | null; html_url: string; language: string | null; pushed_at: string; stargazers_count: number; fork: boolean }

function useRecentRepos() {
    const [repos, setRepos] = useState<Repo[] | null>(null);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        const controller = new AbortController();
        fetch('https://api.github.com/users/nirmalbrj7/repos?sort=pushed&per_page=12', { signal: controller.signal })
            .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
            .then((data: Repo[]) => setRepos(data.filter((r) => !r.fork).slice(0, 6)))
            .catch((e) => { if (!controller.signal.aborted) setFailed(Boolean(e)); });
        return () => controller.abort();
    }, []);
    return { repos, failed };
}

function timeAgo(iso: string) {
    const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
    if (days < 1) return 'today';
    if (days === 1) return 'yesterday';
    if (days < 30) return `${days} days ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;
    const y = Math.floor(days / 365);
    return y === 1 ? 'a year ago' : `${y} years ago`;
}

export default function OpenSource() {
    const { repos, failed } = useRecentRepos();
    const { open } = useLightbox();
    const withImages = tools.filter((t) => t.image);
    const toItem = (t: Tool): LightboxItem => ({
        src: imageSrc(t.image!),
        thumb: imageSrc(t.image!, true),
        alt: `${t.name}: ${t.description}`,
        eyebrow: t.name,
        caption: t.fullDescription,
    });
    const openShot = (tool: Tool) => open(withImages.map(toItem), withImages.findIndex((t) => t.id === tool.id));

    return (
        <>
            <PageHeader title="Open source">
                <p>
                    Tools I build and publish in my own time: a design system, browser extensions, a calendar package
                    and a spatial computing platform. I also contributed to two humanitarian projects now
                    hosted by the Linux Foundation. Each project has its own page with details and setup notes.
                </p>
            </PageHeader>

            <Section title="Tools and platforms" note={`${tools.length} projects`}>
                <ul className="site-tools">
                    {tools.map((tool) => (
                        <li key={tool.id} className="site-tool">
                            <div className="min-w-0 flex flex-col gap-3">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <h3 className="nds-h3">
                                        <Anchor href={`/projects/${tool.id}`} className="site-title-link">{tool.name}</Anchor>
                                    </h3>
                                    {tool.status === 'coming-soon' && <Badge tone="warning">In development</Badge>}
                                    {tool.status === 'beta' && <Badge tone="info">Beta</Badge>}
                                </div>
                                <p className="nds-body-sm nds-text-muted">{tool.description}. Started {tool.year}.</p>
                                <p className="nds-body max-w-measure">{tool.fullDescription}</p>
                                <Facts items={tool.stats} />
                                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                                    <ButtonLink href={`/projects/${tool.id}`} variant="secondary" size="sm" aria-label={`Details for ${tool.name}`}>Details</ButtonLink>
                                    {tool.links.map((l) => <Link key={l.url} href={l.url}>{l.label}</Link>)}
                                </div>
                            </div>
                            {tool.image && (
                                <Figure
                                    className="self-start site-shot"
                                    src={imageSrc(tool.image, true)}
                                    alt={`${tool.name} screenshot`}
                                    ratio="16 / 10"
                                    onZoom={() => openShot(tool)}
                                    zoomLabel={`Enlarge screenshot of ${tool.name}`}
                                />
                            )}
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="Humanitarian projects" note="From my time at Build Change">
                <Rows>
                    {contributions.map((c) => (
                        <Row
                            key={c.name}
                            meta={c.org}
                            title={<Anchor href={`/projects/${c.name.toLowerCase()}`}>{c.name}</Anchor>}
                            sub={c.role}
                        >
                            <p className="max-w-measure">{c.desc}</p>
                            <RelatedLinks ids={c.links} variant="pills" label="Links" />
                        </Row>
                    ))}
                </Rows>
            </Section>

            <Section title="Prototypes" note="Mixed reality experiments and smaller tools">
                <List className="site-list-2">
                    {experiments.map((x) => (
                        <ListItem
                            key={x.name}
                            title={<Anchor href={`/projects/${x.name.toLowerCase()}`} className="site-title-link break-words">{x.name}</Anchor>}
                            sub={x.desc}
                            meta={x.lang}
                        />
                    ))}
                </List>
            </Section>

            <Section
                title="Recently updated"
                note={repos ? 'Read from GitHub when the page loads' : failed ? 'GitHub could not be reached' : 'Loading from GitHub'}
            >
                {failed ? (
                    <p className="nds-text-muted">
                        GitHub didn't respond, so this list is empty for now.{' '}
                        <Link href="https://github.com/nirmalbrj7?tab=repositories">See all repositories on GitHub</Link>.
                    </p>
                ) : (
                    <List aria-busy={repos === null}>
                        {repos === null && Array.from({ length: 4 }).map((_, i) => (
                            <ListItem key={i} title={<Skeleton width="40%" />} sub={<Skeleton width="70%" height={12} />} />
                        ))}
                        {repos?.map((r) => (
                            <ListItem
                                key={r.name}
                                title={<Anchor href={r.html_url} className="site-title-link break-all">{r.name}</Anchor>}
                                sub={r.description ?? undefined}
                                meta={[r.language, r.stargazers_count > 0 ? `${r.stargazers_count} stars` : null, `updated ${timeAgo(r.pushed_at)}`].filter(Boolean).join(', ')}
                            />
                        ))}
                    </List>
                )}
                <p>
                    If you'd like to work on one of these together, <Link href="/contact">get in touch</Link>.
                </p>
            </Section>
        </>
    );
}
