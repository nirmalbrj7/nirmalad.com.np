import { PageHeader, Row, Section } from '@/components/ui/Page';

interface Entry {
    role: string;
    org: string;
    period: string;
    location: string;
    description: string;
    points: string[];
}

const EXPERIENCE: Entry[] = [
    {
        role: 'Adjunct Lecturer',
        org: 'American University of Afghanistan (AUAF)',
        period: 'Spring 2026 to now',
        location: 'Online',
        description: 'Teaching undergraduate computing courses online. AUAF has taught Afghan students remotely since 2021.',
        points: ['Design of Programming Languages (Fall 2026)', 'Web Design and Development (Fall 2026)', 'Fundamentals of Networking and Telecommunications (Spring 2026)'],
    },
    {
        role: 'Research Assistant and Teaching Assistant',
        org: 'Dalhousie University',
        period: 'Sept 2023 to now',
        location: 'Halifax, Canada',
        description: 'PhD research in the GEM Lab on immersive AR narratives. Teaching assistant in AR and VR, software engineering, HCI, UI design and introductory programming.',
        points: ['First-author paper at ICIDS 2025 (Springer LNCS)', 'Teaching assistant for 5 undergraduate courses', 'Web Chair, ACM SUI and VRST 2025'],
    },
    {
        role: 'Lecturer, GIS and Remote Sensing',
        org: 'Institute of Crisis Management Studies (ICMS)',
        period: 'Mar 2023 to Aug 2023',
        location: 'Kathmandu, Nepal',
        description: 'Designed and taught courses on spatial data analysis and geospatial modelling for crisis-management students.',
        points: ['Designed the GIS curriculum and its practical labs', 'Supervised advanced GIS projects'],
    },
    {
        role: 'Technology Program Manager',
        org: 'Build Change',
        period: 'Mar 2022 to Aug 2023',
        location: 'USA and Nepal',
        description: 'Led Build Change\'s digital platforms for resilient housing: BCtap, microfinance platforms with builder guides for Indonesia and the Philippines, and Resilient Housing in a Box with the Cisco Foundation.',
        points: ['Partnership with the Cisco Foundation', 'Microfinance platforms in Indonesia and the Philippines', 'Managed cross-functional teams'],
    },
    {
        role: 'NFT Coding Hub Manager',
        org: 'Build Change',
        period: 'Jan 2019 to Mar 2022',
        location: 'Kathmandu, Nepal',
        description: 'Set up a new IT team for housing technology: digital inspection workflows, monitoring systems and ISAC-SIMO.',
        points: ['Cut organisational downtime by 80%', 'Improved workflow efficiency by 40% with Agile', 'Led ISAC-SIMO (Linux Foundation)'],
    },
    {
        role: 'GIS Intern, then Information Systems Coordinator',
        org: 'Build Change',
        period: 'Oct 2017 to Jan 2019',
        location: 'Kathmandu, Nepal',
        description: 'Built a web GIS platform, introduced IT policy and preventive maintenance, and managed PD3R, Build Change\'s Call for Code entry.',
        points: ['PD3R placed 2nd in Call for Code 2018', 'Cut software costs by 60%', 'Cut system breakdowns by 70%'],
    },
    {
        role: 'IT Project Manager',
        org: 'Polaris Information Technologies',
        period: 'Jan 2015 to Sep 2017',
        location: 'Kathmandu, Nepal',
        description: 'Managed enterprise IT projects from start to finish, including risk management and regular reporting to stakeholders.',
        points: ['Delivered 6 large IT projects on time and under budget', 'Managed client relationships'],
    },
];

const SERVICE: Entry[] = [
    {
        role: 'Web Chair',
        org: 'ACM SUI and VRST 2025',
        period: 'Dec 2025 to now',
        location: 'Montréal, Canada',
        description: 'Ran the websites for the ACM Symposium on Spatial User Interaction and the ACM Symposium on Virtual Reality Software and Technology, working with the organising committees.',
        points: [],
    },
    {
        role: 'Volunteer Instructor',
        org: 'University of the People',
        period: 'Apr 2025 to now',
        location: 'Online',
        description: 'Teaching undergraduates from around the world, in courses from Introduction to Computer Science to Artificial Intelligence.',
        points: [],
    },
    {
        role: 'Technical Volunteer',
        org: 'Earthquake relief',
        period: '2015',
        location: 'Nepal',
        description: 'Helped set up communication channels and IT logistics for relief work after the 2015 earthquake.',
        points: [],
    },
];

const EDUCATION = [
    { degree: 'PhD in Computer Science', school: 'Dalhousie University, Canada', year: 'In progress' },
    { degree: 'MSc in Information Technology', school: 'Leeds Beckett University, United Kingdom', year: '2022' },
    { degree: 'BSc (Hons) Computing', school: 'London Metropolitan University, United Kingdom', year: '2016' },
];

const CREDENTIALS = [
    { title: 'Project Management Professional (PMP)', detail: 'Project Management Institute' },
    { title: 'Member, Canadian Information Processing Society (CIPS)', detail: '' },
    { title: 'Second place, IBM Call for Code 2018', detail: 'Out of 2,500+ entries' },
];

export default function CV() {
    return (
        <>
            <PageHeader
                title="CV"
                aside={
                    <div className="text-sm space-y-1.5 lg:text-right">
                        <p>Halifax, Nova Scotia</p>
                        <p><a href="mailto:nirmalbrj7@gmail.com" className="link">nirmalbrj7@gmail.com</a></p>
                        <p className="pt-3"><a href="/Nirmal_Adhikari_CV.pdf" download className="btn-solid">Download the PDF</a></p>
                    </div>
                }
            >
                <p>
                    PhD researcher in computer science at Dalhousie University. Before that, project and technology
                    management at Build Change and Polaris Information Technologies in Nepal, from 2015 to 2023.
                </p>
            </PageHeader>

            <Section title="Experience">
                <EntryList entries={EXPERIENCE} />
            </Section>

            <Section title="Education">
                <ul>
                    {EDUCATION.map((e) => (
                        <Row key={e.degree} meta={e.year}>
                            <p className="font-semibold">{e.degree}</p>
                            <p className="text-charcoal-600">{e.school}</p>
                        </Row>
                    ))}
                </ul>
            </Section>

            <Section title="Service and volunteering">
                <EntryList entries={SERVICE} />
            </Section>

            <Section title="Certification and awards">
                <ul className="space-y-3">
                    {CREDENTIALS.map((c) => (
                        <li key={c.title}>
                            <span className="font-semibold">{c.title}</span>
                            {c.detail && <span className="text-charcoal-600">. {c.detail}</span>}
                        </li>
                    ))}
                </ul>
            </Section>
        </>
    );
}

function EntryList({ entries }: { entries: Entry[] }) {
    return (
        <ul>
            {entries.map((e) => (
                <Row key={`${e.role}-${e.period}`} meta={<>{e.period}<span className="block">{e.location}</span></>}>
                    <h3 className="text-lg font-semibold leading-snug">{e.role}</h3>
                    <p className="text-charcoal-600">{e.org}</p>
                    <p className="mt-2 prose-body max-w-measure">{e.description}</p>
                    {e.points.length > 0 && (
                        <ul className="mt-2 list-disc pl-5 space-y-0.5 text-charcoal-700 marker:text-charcoal-300">
                            {e.points.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                    )}
                </Row>
            ))}
        </ul>
    );
}
