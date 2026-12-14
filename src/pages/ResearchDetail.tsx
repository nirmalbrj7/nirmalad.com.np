import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { videosFor, type LinkTopic } from '@/data/links';
import { photos, type Photo } from '@/data/media';
import PhotoGallery from '@/components/media/PhotoGallery';
import VideoShelf from '@/components/media/VideoShelf';
import RelatedLinks from '@/components/media/RelatedLinks';
import { Container, Facts, PageHeader, Row, Section } from '@/components/ui/Page';

interface ResearchProject {
    id: string;
    title: string;
    subtitle: string;
    organization: string;
    location: string;
    date: string;
    story: {
        hook: string;
        challenge: string;
        approach: string;
        results: string;
        impact: string;
    };
    methodology?: { step: string; title: string; description: string; icon?: string }[];
    takeaways?: { title: string; description: string }[];
    team: { name: string; role: string }[];
    /** Institutions and partners named on the paper */
    affiliations?: string[];
    technologies: string[];
    publications: { title: string; venue: string; link?: string }[];
    awards?: { title: string; description: string }[];
    relatedLinks: { title: string; url: string }[];
    stats: { label: string; value: string; change?: string }[];
    timeline: { phase: string; description: string; date: string; milestone?: boolean }[];
    /** Topic in data/links: videos and press & links for this story */
    topic?: LinkTopic;
    /** Real photos and project imagery */
    gallery?: Photo[];
}

const projects: Record<string, ResearchProject> = {
    'pd3r': {
        id: 'pd3r',
        title: 'PD3R',
        subtitle: 'A phone app that estimates whether an earthquake-damaged house can be retrofitted',
        organization: 'Build Change, for IBM Call for Code',
        location: 'Kathmandu, Nepal, and Colombia',
        date: '2018',
        story: {
            hook: 'Three years after the 2015 Gorkha earthquake, more than 100,000 people in Nepal were still waiting to return home. Many of their houses could have been strengthened rather than demolished, but only an engineer’s site visit could say so, and engineers were scarce.',
            challenge: 'Each decision needed a specialist assessment, which was slow and expensive to arrange in remote districts. Until it happened, families did not know whether to wait, repair or rebuild, and many stayed in temporary shelter in the meantime.',
            approach: 'Our Build Change team in Kathmandu and Colombia built PD3R (Post-Disaster Rapid Response Retrofit) for IBM’s first Call for Code. Because real labelled photos were rare, we generated synthetic training images of typical house types from 3D building models in Autodesk Revit and Dynamo, combined them with real photographs, and trained a custom visual-recognition model in IBM Watson Studio on more than 2,000 images. A mobile app sent photos to a Laravel API that returned a retrofit-eligibility assessment. I managed the project from model design to the working prototype.',
            results: 'Out of 2,500+ solutions from 100,000+ developers in 156 countries, PD3R was named one of five global finalists and then placed second, winning USD $25,000 and long-term open-source support from The Linux Foundation. Judges included President Bill Clinton.',
            impact: 'The prototype gave a first answer in minutes, though an engineer still had to confirm the retrofit design. The code was published under Call for Code, with me listed first on the authors file, and the approach later became ISAC-SIMO, an IBM-funded tool hosted by the Linux Foundation for checking construction quality with a phone.'
        },
        methodology: [
            { step: '1', title: 'Synthetic data', description: 'Generated labelled images of typical house types from BIM models with Revit and Dynamo.' },
            { step: '2', title: 'Model training', description: 'Trained a custom visual-recognition classifier on 2,000+ synthetic and real images in Watson Studio.' },
            { step: '3', title: 'API and app', description: 'A Laravel API served the model to an Android and React Native app used to take photos in the field.' },
            { step: '4', title: 'Open source', description: 'Published under Call for Code with the Linux Foundation, under the Apache-2.0 licence.' }
        ],
        takeaways: [
            { title: 'Rendered images can stand in for missing photos', description: 'Images rendered from building models filled the gap where labelled disaster photos did not exist.' },
            { title: 'The model makes the first call, not the last', description: 'It speeds up the first decision. Engineers still confirm the retrofit design.' }
        ],
        team: [
            { name: 'Nirmal Adhikari', role: 'Project manager, first-listed author' },
            { name: 'Lakshyana KC', role: 'Author' },
            { name: 'Shreyasha Paudel', role: 'Author' },
            { name: 'Kshitiz Rimal', role: 'Author' },
            { name: 'Nicolas Ortiz', role: 'Author (Colombia)' },
        ],
        technologies: ['IBM Watson Studio', 'Visual Recognition', 'Python', 'Autodesk Revit and Dynamo', 'Laravel', 'Android', 'React Native'],
        publications: [],
        awards: [
            { title: 'Second place, Call for Code 2018', description: 'IBM Call for Code Global Challenge, US$25,000, announced in San Francisco on 29 October 2018.' }
        ],
        relatedLinks: [
            { title: 'PD3R on GitHub', url: 'https://github.com/Call-for-Code/PD3R' },
            { title: 'IBM results announcement', url: 'https://www.prnewswire.com/news-releases/winning-developer-solutions-announced-in-inaugural-call-for-code-global-challenge-to-mitigate-effects-of-natural-disasters-300739705.html' },
            { title: 'Build Change', url: 'https://buildchange.org' }
        ],
        stats: [
            { label: 'Global placing', value: '2nd', change: 'Call for Code 2018' },
            { label: 'Competing entries', value: '2,500+', change: 'from 156 countries' },
            { label: 'Training images', value: '2,000+', change: 'synthetic and real' },
            { label: 'Prize', value: 'US$25,000', change: 'and Linux Foundation support' },
        ],
        timeline: [
            { phase: 'Build', description: 'Synthetic images, model training and app prototype', date: 'Mid 2018' },
            { phase: 'Finalist', description: 'Named one of five global finalists by IBM', date: 'Oct 2018', milestone: true },
            { phase: 'Second place', description: 'Winners announced in San Francisco', date: 'Oct 2018', milestone: true },
            { phase: 'Open source', description: 'Code published, and ISAC-SIMO grows out of PD3R', date: '2019' }
        ],
        topic: 'pd3r',
        gallery: [photos.pd3rFieldFront, photos.pd3rFieldSide, photos.pd3rRender1, photos.pd3rRender2, photos.pd3rRender3, photos.nuwakotAfterQuake]
    },
    'bctap': {
        id: 'bctap',
        title: 'BCtap',
        subtitle: 'The Build Change Technical Assistance Platform, used to run housing programmes from enrolment to reporting',
        organization: 'Build Change',
        location: 'Global',
        date: '2021 to 2024',
        story: {
            hook: 'BCtap is the software Build Change uses to run housing programmes that help families build or strengthen homes against earthquakes and storms.',
            challenge: 'Before it, programmes ran on paper forms and separate systems for homeowners, builders, lenders and governments, which made them hard to grow beyond one place.',
            approach: 'BCtap covers the six steps of a programme: collecting homeowner and site data, design, financing, construction, quality supervision and reporting. It has a web app and a mobile app that works offline in the field.',
            results: 'Project teams, governments, builders, homeowners and lenders all use it.',
            impact: 'It was developed and tested in more than 26 countries, and has been used before disasters and to rebuild after more than 40 earthquakes, windstorms, floods and fires.'
        },
        methodology: [
            { step: '1', title: 'Assessment', description: 'Collect homeowner data and assess the site.' },
            { step: '2', title: 'Design and finance', description: 'Generate the design and arrange small loans.' },
            { step: '3', title: 'Construction', description: 'Guide builders with step-by-step instructions on a phone.' },
            { step: '4', title: 'Supervision and reporting', description: 'Check quality and report to funders and partners.' }
        ],
        takeaways: [
            { title: 'Every country needs changes', description: 'The platform has to adapt to local building materials, rules and ways of working.' },
            { title: 'Link money to quality', description: 'Tying loan payments to construction checks helps homeowners get a safe house for what they borrow.' }
        ],
        team: [
            { name: 'Build Change technology team', role: 'Platform development' },
            { name: 'Nirmal Adhikari', role: 'Tech lead and programme manager' },
            { name: 'Technology partners', role: 'Autodesk, Cisco, IBM, Microsoft' },
            { name: 'Local governments and microfinance institutions', role: 'Partners' },
        ],
        technologies: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'offline sync'],
        publications: [],
        relatedLinks: [
            { title: 'BCtap website', url: 'https://bctap.buildchange.org' },
            { title: 'Build Change technology programmes', url: 'https://buildchange.org/technology-programs' }
        ],
        topic: 'bctap',
        stats: [
            { label: 'Countries', value: '26+', change: 'developed and tested in' },
            { label: 'Disasters', value: '40+', change: 'earthquakes, storms, floods, fires' },
            { label: 'Steps covered', value: '6', change: 'assessment to reporting' },
            { label: 'Apps', value: 'Web and mobile', change: 'mobile works offline' },
        ],
        timeline: [
            { phase: 'Start', description: 'Planning and architecture', date: '2021', milestone: true },
            { phase: 'Development', description: 'Core features and offline support', date: '2022' },
            { phase: 'Rollout', description: 'Used in several countries', date: '2023', milestone: true },
            { phase: 'Machine learning', description: 'Models added for quality checks', date: '2024' }
        ]
    },
    'isac-simo': {
        id: 'isac-simo',
        title: 'ISAC-SIMO',
        subtitle: 'Intelligent Supervision Assistant for Construction: checking building work from phone photos',
        organization: 'Build Change, with IBM and the Linux Foundation',
        location: 'Open source, used internationally',
        date: '2020 to 2021',
        story: {
            hook: 'Most people cannot tell a well-built wall from a poorly built one, and the engineers who can are not on every building site.',
            challenge: 'Without that expertise on site, a lot of construction went unchecked. Checking it by hand is slow and expensive.',
            approach: 'ISAC-SIMO puts a set of construction quality checks into a mobile app. It uses machine learning and image processing to give feedback on specific elements, such as masonry walls and reinforced concrete columns.',
            results: 'Build Change started it with support from IBM, so that anyone with a phone could spot problems in the workmanship, not only technical staff.',
            impact: 'The models and the platform are open source, so other organisations can use and adapt them.'
        },
        methodology: [
            { step: '1', title: 'Collecting images', description: 'Thousands of photos of masonry and reinforced concrete columns.' },
            { step: '2', title: 'Training models', description: 'IBM Watson machine learning models trained on the labelled photos.' },
            { step: '3', title: 'Building the app', description: 'The models run behind an app meant for everyday use on site.' },
            { step: '4', title: 'Open source release', description: 'Code published through LF Projects and GitHub.' }
        ],
        takeaways: [
            { title: 'Photos can stand in for some site visits', description: 'Computer vision can catch some construction problems that would otherwise need an engineer to see.' },
            { title: 'Open source helps others pick it up', description: 'Hosting it with the Linux Foundation made it easier for other groups to use.' }
        ],
        team: [
            { name: 'Nirmal Adhikari', role: 'Project manager and tech lead for the ML pipeline and homeowner app' },
            { name: 'Build Change', role: 'Started the project' },
            { name: 'IBM', role: 'Call for Code grant' },
            { name: 'Autodesk Foundation', role: 'Funding and pro bono expertise' },
            { name: 'The Linux Foundation', role: 'Open-source host' }
        ],
        technologies: ['React Native', 'Python', 'IBM Watson ML', 'Django'],
        publications: [
            { title: 'Developer Guide', venue: 'Docs', link: 'https://docs.isac-simo.net/developer-guide/' }
        ],
        relatedLinks: [
            { title: 'ISAC-SIMO website', url: 'https://isac-simo.net/' },
            { title: 'GitHub organisation', url: 'https://github.com/ISAC-SIMO' },
            { title: 'Linux Foundation announcement', url: 'https://www.linuxfoundation.org/press/press-release/new-open-source-project-uses-machine-learning-to-inform-quality-assurance-for-construction-in-emerging-nations' }
        ],
        topic: 'isac-simo',
        gallery: [photos.isacOverview, photos.isacRebarShape, photos.isacRebarTexture, photos.isacRebarCage, photos.isacBond, photos.isacBondGoNoGo],
        stats: [
            { label: 'Checks', value: 'Rebar and walls', change: 'shape, texture, spacing, bond, mortar' },
            { label: 'Grant', value: 'IBM', change: 'Call for Code' },
            { label: 'Host', value: 'Linux Foundation', change: 'since June 2021' },
            { label: 'License', value: 'Apache-2.0', change: 'open source' },
        ],
        timeline: [
            { phase: 'Origin', description: 'Grows out of PD3R, Call for Code 2018 runner-up', date: '2019', milestone: true },
            { phase: 'Development', description: 'IBM grant; ML pipeline and mobile app built', date: '2020' },
            { phase: 'Demo', description: 'Build Change publishes the app walkthrough', date: 'Jan 2021' },
            { phase: 'Linux Foundation', description: 'Hosted as an open-source project', date: 'Jun 2021', milestone: true }
        ]
    },
    'ar-narratives': {
        id: 'ar-narratives',
        title: 'Locative AR narratives',
        subtitle: 'Building AR stories from people\'s experiences of a place, and moving them to new places',
        organization: 'Dalhousie University',
        location: 'Halifax, Canada',
        date: '2023 to now',
        story: {
            hook: 'Locative augmented reality (AR) stories are tied to a place. Making them raises two problems: collecting data about a place and what people have lived through there, and turning that into stories that work in the original place or in a new one.',
            challenge: 'There was no tested method for capturing both the lived experiences of a source community, such as a high school, and the layout of its spaces, so that the stories could be mapped onto other buildings.',
            approach: 'We developed a method in phases. First we collect lived socio-spatial experiences and analyse the spatial layout of the source place. Then we work with experts in situated theatre and architecture to turn that material into AR narratives that reflect the source place.',
            results: 'In a study with 48 participants, universal themes from the source stories still resonated when the stories were deployed in a different place using the method.',
            impact: 'The study also showed where the method struggles: stories can feel out of place in the new site, and adapting them using spatial measurements is hard. The paper was published at ICIDS 2025.'
        },
        methodology: [
            { step: '1', title: 'Collect', description: 'Gather lived socio-spatial experiences and spatial measurements.' },
            { step: '2', title: 'Synthesise', description: 'Work with theatre and architecture experts to shape the themes into stories.' },
            { step: '3', title: 'Deploy', description: 'Run the stories in AR in the target buildings.' },
            { step: '4', title: 'Study', description: 'A mixed-methods study with 48 participants.' }
        ],
        takeaways: [
            { title: 'Some themes travel', description: 'Universal themes from site-specific stories can still resonate in a different building.' },
            { title: 'Some things do not', description: 'Matching a story\'s spatial structure to a different building is still hard, and parts of a story can feel out of place.' }
        ],
        team: [
            { name: 'Nirmal Adhikari', role: 'First author, PhD researcher' },
            { name: 'Dr. Derek Reilly', role: 'Supervisor, GEM Lab, Dalhousie' },
            { name: 'Brian Lilley', role: 'Co-author' },
            { name: 'Martha Radice', role: 'Co-author' },
            { name: 'Susan Fitzgerald', role: 'Co-author' },
            { name: 'Alex McLean', role: 'Co-author' },
        ],
        affiliations: ['Dalhousie University', 'Zuppa Theatre', 'Universidad del Norte', 'University of Amsterdam'],
        technologies: ['HoloLens 2', 'Unity', 'space syntax', 'spatial analysis', 'qualitative analysis'],
        publications: [
            { title: 'Combining Experiential and Spatial Data for Immersive AR Narrative Creation: A Phased Methodology', venue: "ICIDS 2025, Saint Julian's, Malta. Springer LNCS 16374, pp. 133–157", link: 'https://doi.org/10.1007/978-3-032-12408-1_8' }
        ],
        relatedLinks: [
            { title: 'The chapter on Springer', url: 'https://link.springer.com/chapter/10.1007/978-3-032-12408-1_8' }
        ],
        stats: [
            { label: 'Participants', value: '48', change: 'in the study' },
            { label: 'Venue', value: 'ICIDS 2025', change: 'Springer LNCS, peer reviewed' },
            { label: 'Headset', value: 'HoloLens 2', change: 'source and target sites' },
            { label: 'Accesses', value: '1,000+', change: 'first year online' },
        ],
        timeline: [
            { phase: 'Method design', description: 'Planning the phases', date: '2023' },
            { phase: 'Synthesis', description: 'Workshops with theatre collaborators', date: '2024' },
            { phase: 'Study', description: 'Testing with 48 participants', date: '2024', milestone: true },
            { phase: 'Publication', description: 'Presented at ICIDS 2025 in Malta, published in Springer LNCS', date: 'Dec 2025', milestone: true }
        ],
        topic: 'ar-narratives',
        gallery: [photos.dalhousie, photos.halifax]
    }
};


export default function ResearchDetail() {
    const { projectId } = useParams<{ projectId: string }>();
    const project = projectId && Object.prototype.hasOwnProperty.call(projects, projectId) ? projects[projectId] : null;

    useEffect(() => {
        if (project) document.title = `${project.title} | Nirmal Adhikari`;
    }, [project]);

    if (!project) return <Navigate to="/research" replace />;

    const videos = project.topic ? videosFor(project.topic) : [];
    const gallery = project.gallery ?? [];

    return (
        <article>
            <Container className="pt-10 md:pt-14">
                <Link to="/research" className="text-sm link">Back to research</Link>
            </Container>
            <PageHeader title={project.title}>
                <p>{project.subtitle}.</p>
                <p className="font-sans text-base text-charcoal-600">{project.organization}. {project.location}. {project.date}.</p>
            </PageHeader>

            <Container className="-mt-2 pb-10 md:pb-14">
                <Facts
                    className="gap-x-10 gap-y-4 text-base"
                    items={project.stats.map((s) => ({
                        label: s.label,
                        value: <>{s.value}{s.change && <span className="block text-sm font-normal text-charcoal-500">{s.change}</span>}</>,
                    }))}
                />
            </Container>

            <Section title="The problem">
                <div className="prose-body max-w-measure space-y-4">
                    <p>{project.story.hook}</p>
                    <p>{project.story.challenge}</p>
                </div>
            </Section>

            <Section title="What we did">
                <p className="prose-body max-w-measure">{project.story.approach}</p>
                {project.methodology && (
                    <ol className="mt-8 grid gap-6 sm:grid-cols-2 max-w-4xl">
                        {project.methodology.map((m) => (
                            <li key={m.step} className="border-t-2 border-ink pt-3">
                                <p className="font-semibold"><span className="tabular-nums text-charcoal-500 mr-2">{m.step}</span>{m.title}</p>
                                <p className="mt-1 text-charcoal-700">{m.description}</p>
                            </li>
                        ))}
                    </ol>
                )}
                <p className="mt-8 text-sm text-charcoal-600">Built with {project.technologies.join(', ')}.</p>
            </Section>

            <Section title="What came of it">
                <div className="prose-body max-w-measure space-y-4">
                    <p>{project.story.results}</p>
                    <p>{project.story.impact}</p>
                </div>
                {project.takeaways && (
                    <dl className="mt-8 grid gap-6 sm:grid-cols-2 max-w-4xl">
                        {project.takeaways.map((t) => (
                            <div key={t.title}>
                                <dt className="font-semibold">{t.title}</dt>
                                <dd className="mt-1 text-charcoal-700">{t.description}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {project.awards?.map((a) => (
                    <p key={a.title} className="mt-6 text-charcoal-700"><span className="font-semibold text-coral-600">{a.title}.</span> {a.description}</p>
                ))}
            </Section>

            <Section title="Timeline">
                <ol>
                    {project.timeline.map((t) => (
                        <Row key={t.phase + t.date} meta={t.date}>
                            <p className={t.milestone ? 'font-semibold' : 'font-medium'}>{t.phase}</p>
                            <p className="text-charcoal-700">{t.description}</p>
                        </Row>
                    ))}
                </ol>
            </Section>

            {(videos.length > 0 || gallery.length > 0) && (
                <Section title={gallery.length > 0 ? 'Photos and video' : 'Video'}>
                    {videos.length > 0 && <VideoShelf videos={videos} className="mb-10" />}
                    {gallery.length > 0 && <PhotoGallery photos={gallery} columns={3} />}
                </Section>
            )}

            <Section title="People">
                <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 max-w-4xl">
                    {project.team.map((m) => (
                        <li key={m.name}>
                            <span className="font-semibold">{m.name}</span>
                            <span className="block text-sm text-charcoal-600">{m.role}</span>
                        </li>
                    ))}
                </ul>
                {project.affiliations && (
                    <p className="mt-6 text-sm text-charcoal-600">Institutions on the paper: {project.affiliations.join(', ')}.</p>
                )}
            </Section>

            {project.publications.length > 0 && (
                <Section title="Publications">
                    <ul className="space-y-3">
                        {project.publications.map((p) => (
                            <li key={p.title}>
                                {p.link ? <a href={p.link} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-teal-700">{p.title}</a> : <span className="font-semibold">{p.title}</span>}
                                <span className="block text-sm font-serif italic text-charcoal-700">{p.venue}</span>
                            </li>
                        ))}
                    </ul>
                </Section>
            )}

            <Section title="Links">
                <ul className="space-y-1">
                    {project.relatedLinks.map((l) => (
                        <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer" className="link">{l.title}</a></li>
                    ))}
                </ul>
                {project.topic && (
                    <div className="mt-8">
                        <h3 className="font-semibold mb-3">Press and other coverage</h3>
                        <RelatedLinks topic={project.topic} variant="list" excludeVideos />
                    </div>
                )}
            </Section>
        </article>
    );
}
