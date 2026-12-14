import { PageHeader, Row, Section } from '@/components/ui/Page';

interface Post {
    title: string;
    date: string;
    iso: string;
    topic: string;
    platform: 'LinkedIn' | 'Medium';
    readTime: string;
    excerpt: string;
    link: string;
}

const posts: Post[] = [
    {
        title: 'Beyond User Testing: Why Heuristic Evaluation Is Your Secret Weapon for Better UX',
        date: 'February 27, 2025',
        iso: '2025-02-27',
        topic: 'UX and research',
        platform: 'LinkedIn',
        readTime: '9 min read',
        excerpt: 'When to run a heuristic evaluation instead of a user test, a step-by-step process for doing one, and a template teams can download and reuse.',
        link: 'https://www.linkedin.com/pulse/beyond-user-testing-why-heuristic-evaluation-your-secret-adhikari-fdkac/',
    },
    {
        title: 'GIS: Its Problems and Potential Solution Approaches in the IT Profession',
        date: 'September 2, 2020',
        iso: '2020-09-02',
        topic: 'GIS and disasters',
        platform: 'LinkedIn',
        readTime: '9 min read',
        excerpt: 'What a GIS is, the problems teams run into when they adopt one (from data quality to skills), and ways to deal with them.',
        link: 'https://www.linkedin.com/pulse/gis-its-problems-potential-solution-approaches-nirmal-adhikari/',
    },
    {
        title: 'Implementation of Geographic Information System (GIS) Technology to Plan, Monitor and Manage',
        date: 'September 1, 2020',
        iso: '2020-09-01',
        topic: 'GIS and disasters',
        platform: 'Medium',
        readTime: '3 min read',
        excerpt: 'Disasters hit hardest at the local level. How GIS helps plan, monitor and manage the response there, and what it takes to turn map data into decisions.',
        link: 'https://medium.com/@nirmaladhikari/implementation-of-geographic-information-system-gis-technology-to-plan-monitor-and-manage-d22ec4d2fa9f',
    },
];

export default function Blog() {
    return (
        <>
            <PageHeader title="Writing">
                <p>Articles on usability evaluation and on GIS for disaster management, published on LinkedIn and Medium.</p>
            </PageHeader>

            <Section title="Articles" note={`${posts.length} posts`}>
                <ul>
                    {posts.map((p) => (
                        <Row key={p.link} meta={<time dateTime={p.iso}>{p.date}</time>}>
                            <h3 className="text-lg md:text-xl font-semibold leading-snug">
                                <a href={p.link} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">{p.title}</a>
                            </h3>
                            <p className="mt-1 text-sm text-charcoal-500">{p.topic}, {p.platform}, {p.readTime}</p>
                            <p className="mt-2 prose-body max-w-measure">{p.excerpt}</p>
                            <p className="mt-2">
                                <a href={p.link} target="_blank" rel="noopener noreferrer" className="link text-sm font-semibold">
                                    Read on {p.platform}
                                </a>
                            </p>
                        </Row>
                    ))}
                </ul>
            </Section>
        </>
    );
}
