import { Card, CardBody, DescriptionList } from '@nirmal/design-system-react';
import AnchoredPhoto from '@/components/ui/AnchoredPhoto';
import PhotoGallery from '@/components/media/PhotoGallery';
import { Anchor, ButtonLink, Link } from '@/components/ds/links';
import { Award, Container, PageHeader, Row, Rows, Section } from '@/components/ui/Page';
import { imageSrc, photos } from '@/data/media';
import { researchProjects } from '@/data/research';
import { publications, ME } from '@/data/publications';
import { courses } from '@/data/teaching';
import { creditText } from '@/components/media/lightboxContext';

const EMAIL = 'contact@nirmalad.com.np';

const teachingNow = courses.filter((c) => c.institution === 'auaf' && c.status === 'current');
const currentTerm = teachingNow[0]?.term;

const recentPapers = [...publications]
    .sort((a, b) => (b.date ?? `${b.year}`).localeCompare(a.date ?? `${a.year}`))
    .slice(0, 3);

const latest = publications.find((p) => p.highlight);

function Now() {
    const items = [
        {
            term: 'Studying',
            value: (
                <>
                    Locative AR narratives in the{' '}
                    <Link href="https://gem.cs.dal.ca/people/nirmal-adhikari/">GEM Lab</Link>, with Dr. Derek Reilly
                </>
            ),
        },
        ...(teachingNow.length > 0
            ? [{ term: `Teaching, ${currentTerm}`, value: `${teachingNow.map((c) => c.title).join(' and ')}, American University of Afghanistan (online)` }]
            : []),
        ...(latest
            ? [{
                term: 'Latest paper',
                value: (
                    <>
                        <Link href={`https://doi.org/${latest.doi}`}>{latest.venue.replace('Interactive Storytelling: ', '')}</Link>, first author
                    </>
                ),
            }]
            : []),
    ];
    return (
        <Card><CardBody className="site-now">
            <h2 className="nds-h4">Now</h2>
            <DescriptionList items={items} />
            <p className="nds-caption nds-text-muted">Updated September 2026</p>
        </CardBody></Card>
    );
}

export default function Home() {
    return (
        <>
            <PageHeader
                title="Nirmal Adhikari"
                overline="PhD researcher, Dalhousie University"
                aside={<Now />}
                asideLabel="Now"
                actions={
                    <>
                        <ButtonLink href="/research" variant="primary">Research</ButtonLink>
                        <ButtonLink href="/publications" variant="secondary">Publications</ButtonLink>
                    </>
                }
            >
                <p>
                    I'm a PhD researcher in computer science at Dalhousie University in Halifax. I study
                    locative augmented reality: stories built from people's experiences of a real building,
                    shown through a headset in that building or adapted to a new one.
                </p>
                <p>
                    Before the PhD I spent six years at Build Change, building and managing software for
                    housing recovery after disasters, first in Nepal after the 2015 earthquake and later in
                    Dominica, Colombia, the Philippines and Indonesia. I also teach computing online.
                </p>
                <p className="site-header-links">
                    <Link href="/Nirmal_Adhikari_CV.pdf" standalone icon="download">CV (PDF)</Link>
                    <Link href={`mailto:${EMAIL}`} standalone icon="mail">{EMAIL}</Link>
                </p>
            </PageHeader>

            <Container className="site-hero-photo">
                <figure className="nds-figure">
                    <AnchoredPhoto
                        src={imageSrc(photos.dalhousie.id)}
                        alt={photos.dalhousie.alt}
                        width={1600}
                        height={941}
                        anchors={[
                            {
                                x: 38,
                                y: 30,
                                title: 'GEM Lab',
                                detail: 'Graphics and Experiential Media Lab, where my PhD research is based',
                            },
                        ]}
                    />
                    <figcaption className="nds-figure__caption">
                        Goldberg Computer Science Building, Dalhousie University. The label is drawn the way an AR
                        headset pins a note to a place.
                        <span className="nds-figure__credit">
                            Photo: <Anchor href={photos.dalhousie.credit.source}>{creditText(photos.dalhousie)}</Anchor>
                        </span>
                    </figcaption>
                </figure>
            </Container>

            <Section title="Selected work" note={<Link href="/projects">All projects</Link>}>
                <Rows>
                    {researchProjects.map((p) => (
                        <Row key={p.id} meta={p.period} title={<Anchor href={`/research/${p.id}`}>{p.title}</Anchor>} sub={p.organization}>
                            <p className="prose-body max-w-measure">{p.summary}</p>
                            {p.award && <Award>{p.award}</Award>}
                        </Row>
                    ))}
                </Rows>
                <p className="nds-text-muted max-w-measure">
                    I also make small open-source tools for the browser.{' '}
                    <Link href="/open-source">See the open-source page</Link>.
                </p>
            </Section>

            <Section title="Recent papers" note={<Link href="/publications">All publications</Link>}>
                <Rows>
                    {recentPapers.map((p) => (
                        <Row key={p.id} meta={p.year} title={p.doi ? <Anchor href={`https://doi.org/${p.doi}`}>{p.title}</Anchor> : p.title}>
                            <p className="nds-body-sm nds-text-muted">
                                {p.authors.map((a, i) => (
                                    <span key={a}>
                                        {a === ME ? <strong className="text-text">{a}</strong> : a}
                                        {i < p.authors.length - 1 ? ', ' : ''}
                                    </span>
                                ))}
                            </p>
                            <p className="nds-body-sm italic">{p.venue}</p>
                            {p.award && <Award>{p.award}</Award>}
                        </Row>
                    ))}
                </Rows>
            </Section>

            <Section
                title="Where the earlier work was used"
                note="Photos by others under open licences, credited under each one."
            >
                <p className="prose-body max-w-measure">
                    Nuwakot after the 2015 earthquake, Roseau the day after Hurricane Maria, and self-built hillside
                    homes in Bogotá. The software I worked on at Build Change supported housing programmes in all three places.
                </p>
                <PhotoGallery
                    layout="strip"
                    label="Places the earlier work was used"
                    photos={[photos.nuwakotAfterQuake, photos.nuwakotRebuild, photos.roseauAerial, photos.bogota]}
                />
            </Section>
        </>
    );
}
