import { Link } from 'react-router-dom';
import AnchoredPhoto from '@/components/ui/AnchoredPhoto';
import PhotoGallery from '@/components/media/PhotoGallery';
import { Container, Row, Section } from '@/components/ui/Page';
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

export default function Home() {
    return (
        <>
            <Container className="pt-12 md:pt-20 pb-10 md:pb-14">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
                    <div>
                        <h1 className="text-[2.75rem] md:text-[4rem] leading-[1.02] font-semibold tracking-[-0.025em]">
                            Nirmal Adhikari
                        </h1>
                        <div className="mt-6 max-w-measure prose-body text-lg md:text-[1.25rem] md:leading-[1.65] space-y-4">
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
                        </div>
                        <p className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
                            <Link to="/research" className="link">Research</Link>
                            <Link to="/publications" className="link">Publications</Link>
                            <a href="/Nirmal_Adhikari_CV.pdf" className="link">CV (PDF)</a>
                            <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>
                        </p>
                    </div>

                    <aside aria-labelledby="now-title" className="lg:pt-3">
                        <h2 id="now-title" className="text-base font-semibold border-b border-ink pb-2">Now</h2>
                        <dl className="divide-y divide-rule">
                            <div className="py-3">
                                <dt className="text-sm text-charcoal-500">Studying</dt>
                                <dd className="mt-0.5">
                                    Locative AR narratives in the{' '}
                                    <a href="https://gem.cs.dal.ca/people/nirmal-adhikari/" target="_blank" rel="noopener noreferrer" className="link">GEM Lab</a>, with Dr. Derek Reilly
                                </dd>
                            </div>
                            {teachingNow.length > 0 && (
                                <div className="py-3">
                                    <dt className="text-sm text-charcoal-500">Teaching, {currentTerm}</dt>
                                    <dd className="mt-0.5">
                                        {teachingNow.map((c) => c.title).join(' and ')}, American University of Afghanistan (online)
                                    </dd>
                                </div>
                            )}
                            {latest && (
                                <div className="py-3">
                                    <dt className="text-sm text-charcoal-500">Latest paper</dt>
                                    <dd className="mt-0.5">
                                        <a href={`https://doi.org/${latest.doi}`} target="_blank" rel="noopener noreferrer" className="link">
                                            {latest.venue.replace('Interactive Storytelling: ', '')}
                                        </a>
                                        , first author
                                    </dd>
                                </div>
                            )}
                        </dl>
                        <p className="mt-2 text-xs text-charcoal-500">Updated September 2026</p>
                    </aside>
                </div>
            </Container>

            <Container className="pb-14 md:pb-20">
                <figure>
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
                    <figcaption className="mt-2 text-sm text-charcoal-500">
                        Goldberg Computer Science Building, Dalhousie University. Photo:{' '}
                        <a href={photos.dalhousie.credit.source} target="_blank" rel="noopener noreferrer" className="hover:text-ink underline underline-offset-2">
                            {creditText(photos.dalhousie)}
                        </a>
                        . The label is drawn the way an AR headset pins a note to a place.
                    </figcaption>
                </figure>
            </Container>

            <Section title="Selected work" note={<Link to="/projects" className="link">All projects</Link>}>
                <ul>
                    {researchProjects.map((p) => (
                        <Row key={p.id} meta={p.period}>
                            <h3 className="text-lg font-semibold">
                                <Link to={`/research/${p.id}`} className="hover:text-teal-700">{p.title}</Link>
                            </h3>
                            <p className="text-sm text-charcoal-500">{p.organization}</p>
                            <p className="mt-2 prose-body max-w-measure">{p.summary}</p>
                            {p.award && <p className="mt-2 text-sm font-semibold text-coral-600">{p.award}</p>}
                        </Row>
                    ))}
                </ul>
                <p className="mt-6 text-charcoal-600 max-w-measure">
                    I also make small open-source tools for the browser.{' '}
                    <Link to="/open-source" className="link">See the open-source page</Link>.
                </p>
            </Section>

            <Section title="Recent papers" note={<Link to="/publications" className="link">All publications</Link>}>
                <ul>
                    {recentPapers.map((p) => (
                        <Row key={p.id} meta={p.year}>
                            <h3 className="text-lg font-semibold leading-snug">
                                {p.doi ? (
                                    <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">{p.title}</a>
                                ) : p.title}
                            </h3>
                            <p className="mt-1 text-sm text-charcoal-600">
                                {p.authors.map((a, i) => (
                                    <span key={a}>
                                        {a === ME ? <strong className="font-semibold text-ink">{a}</strong> : a}
                                        {i < p.authors.length - 1 ? ', ' : ''}
                                    </span>
                                ))}
                            </p>
                            <p className="mt-1 text-sm font-serif italic text-charcoal-700">{p.venue}</p>
                            {p.award && <p className="mt-1 text-sm font-semibold text-coral-600">{p.award}</p>}
                        </Row>
                    ))}
                </ul>
            </Section>

            <Section
                title="Where the earlier work was used"
                note="Photos by others under open licences, credited under each one."
            >
                <p className="prose-body max-w-measure mb-6">
                    Nuwakot after the 2015 earthquake, Roseau the day after Hurricane Maria, and self-built hillside
                    homes in Bogotá. The software I worked on at Build Change supported housing programmes in all three places.
                </p>
                <PhotoGallery
                    layout="strip"
                    columns={4}
                    photos={[photos.nuwakotAfterQuake, photos.nuwakotRebuild, photos.roseauAerial, photos.bogota]}
                />
            </Section>
        </>
    );
}
