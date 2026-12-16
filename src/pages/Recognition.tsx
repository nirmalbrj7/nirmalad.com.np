import { Anchor, Link } from '@/components/ds/links';
import { List, ListItem } from '@nirmal/design-system-react';
import RelatedLinks from '@/components/media/RelatedLinks';
import LiteYouTube from '@/components/media/LiteYouTube';
import { linkById, posterSrc } from '@/data/links';
import { PageHeader, Row, Rows, Section } from '@/components/ui/Page';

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
                <Rows>
                    <Row meta="2025" title="Best Paper Award" milestone>
                        <p className="prose-body max-w-measure">
                            For “Virtual Reality for Active Aging: First-Time Experiences of Older Adults with First
                            Steps,” with Roland Goddy-Worlu and Derek Reilly, at <em>Our Future is Aging</em>, the Nova
                            Scotia Centre on Aging's conference in Halifax.
                        </p>
                        <p><Link href="/publications" standalone>See the publication</Link></p>
                    </Row>
                    <Row meta="2018" title="Second place, IBM Call for Code Global Challenge" milestone>
                        <p className="prose-body max-w-measure">
                            PD3R, the retrofit-assessment model I managed at Build Change, placed second of 2,500+
                            entries from 100,000+ developers in 156 countries. The prize was US$25,000 and long-term
                            open-source support from the Linux Foundation. The results were announced in San Francisco
                            in October 2018; the judges included President Bill Clinton.
                        </p>
                        <RelatedLinks ids={['prnewswire-cfc2018', 'ibm-newsroom-top5', 'github-pd3r']} label="Sources" />
                        <figure className="nds-figure grid gap-4 md:grid-cols-[minmax(0,1fr)_14rem] items-start">
                            <LiteYouTube videoId="mVkjJx_Ko3k" title="Call for Code: Artificial Intelligence for Retrofitting" poster={posterSrc('mVkjJx_Ko3k', false)} duration="3:00" />
                            <figcaption className="nds-figure__caption">
                                The entry video, published by Build Change on the day IBM named the five global finalists.{' '}
                                <Link href="/research/pd3r">Read about PD3R</Link>.
                            </figcaption>
                        </figure>
                    </Row>
                </Rows>
            </Section>

            <Section title="Academic service">
                <Rows>
                    {service.map((s) => {
                        const l = linkById[s.link];
                        return (
                            <Row key={s.link} meta={s.dates} title={s.role} sub={`${s.event}, ${s.place}`}>
                                {l && <p><Link href={l.url}>Organising committee</Link></p>}
                            </Row>
                        );
                    })}
                </Rows>
            </Section>

            <Section title="Certification and memberships">
                <List>
                    <ListItem
                        title={<Anchor href="https://www.pmi.org/certifications/project-management-pmp" className="site-title-link">Project Management Professional (PMP)</Anchor>}
                        sub="Project Management Institute, 2020"
                    />
                    {memberships.map((m) => (
                        <ListItem
                            key={m.name}
                            title={m.url ? <Anchor href={m.url} className="site-title-link">{m.name}</Anchor> : m.name}
                            sub="Member"
                        />
                    ))}
                </List>
            </Section>
        </>
    );
}
