import { Link } from 'react-router-dom';
import RelatedLinks from '@/components/media/RelatedLinks';
import LiteYouTube from '@/components/media/LiteYouTube';
import { linkById, posterSrc } from '@/data/links';
import { PageHeader, Row, Section } from '@/components/ui/Page';

const service = [
    { role: 'Web Chair', event: 'ACM Symposium on Virtual Reality Software and Technology (VRST 2025)', place: 'Montréal, Canada', dates: '12–14 November 2025', link: 'acm-vrst2025' },
    { role: 'Web Chair', event: 'ACM Symposium on Spatial User Interaction (SUI 2025)', place: 'Montréal, Canada', dates: '10–11 November 2025', link: 'acm-sui2025' },
];

const memberships = [
    { name: 'Canadian Information Processing Society (CIPS)', url: 'https://cips.ca' },
    { name: 'International Association of Engineers (IAENG)', url: 'https://www.iaeng.org' },
    { name: 'Information Technology Professionals Association (ITPA)' },
];

export default function Recognition() {
    return (
        <>
            <PageHeader title="Awards and service" />

            <Section title="Awards">
                <ul>
                    <Row meta="2025">
                        <h3 className="text-lg font-semibold">Best Paper Award</h3>
                        <p className="mt-1 prose-body max-w-measure">
                            For “Virtual Reality for Active Aging: First-Time Experiences of Older Adults with First
                            Steps,” with Roland Goddy-Worlu and Derek Reilly, at <em>Our Future is Aging</em>, the Nova
                            Scotia Centre on Aging's conference in Halifax.
                        </p>
                        <p className="mt-2"><Link to="/publications" className="link text-sm font-semibold">See the publication</Link></p>
                    </Row>
                    <Row meta="2018">
                        <h3 className="text-lg font-semibold">Second place, IBM Call for Code Global Challenge</h3>
                        <p className="mt-1 prose-body max-w-measure">
                            PD3R, the retrofit-assessment model I managed at Build Change, placed second of 2,500+
                            entries from 100,000+ developers in 156 countries. The prize was US$25,000 and long-term
                            open-source support from the Linux Foundation. The results were announced in San Francisco
                            in October 2018; the judges included President Bill Clinton.
                        </p>
                        <RelatedLinks ids={['prnewswire-cfc2018', 'ibm-newsroom-top5', 'github-pd3r']} label="Sources" className="mt-3" />
                        <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_14rem] items-start">
                            <LiteYouTube videoId="mVkjJx_Ko3k" title="Call for Code: Artificial Intelligence for Retrofitting" poster={posterSrc('mVkjJx_Ko3k', false)} duration="3:00" />
                            <p className="text-sm text-charcoal-600">
                                The entry video, published by Build Change on the day IBM named the five global finalists.{' '}
                                <Link to="/research/pd3r" className="link">Read about PD3R</Link>.
                            </p>
                        </div>
                    </Row>
                </ul>
            </Section>

            <Section title="Academic service">
                <ul>
                    {service.map((s) => {
                        const l = linkById[s.link];
                        return (
                            <Row key={s.link} meta={s.dates}>
                                <h3 className="text-lg font-semibold">{s.role}</h3>
                                <p className="text-charcoal-700">{s.event}, {s.place}</p>
                                {l && (
                                    <p className="mt-1">
                                        <a href={l.url} target="_blank" rel="noopener noreferrer" className="link text-sm">Organising committee</a>
                                    </p>
                                )}
                            </Row>
                        );
                    })}
                </ul>
            </Section>

            <Section title="Certification and memberships">
                <ul className="space-y-3">
                    <li>
                        <a href="https://www.pmi.org/certifications/project-management-pmp" target="_blank" rel="noopener noreferrer" className="link font-semibold">
                            Project Management Professional (PMP)
                        </a>
                        <span className="text-charcoal-600">, Project Management Institute, 2020</span>
                    </li>
                    {memberships.map((m) => (
                        <li key={m.name}>
                            {m.url ? (
                                <a href={m.url} target="_blank" rel="noopener noreferrer" className="link">{m.name}</a>
                            ) : m.name}
                            <span className="text-charcoal-600">, member</span>
                        </li>
                    ))}
                </ul>
            </Section>
        </>
    );
}
