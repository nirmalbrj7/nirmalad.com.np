// Research projects listed on /research and the home page.
// Each id has a full write-up at /research/<id> (see pages/ResearchDetail.tsx).
// Figures come from the paper or the sources linked on the detail page.

export interface ResearchProject {
    id: string;
    title: string;
    /** One sentence: what the project is */
    summary: string;
    organization: string;
    location: string;
    period: string;
    facts: { label: string; value: string }[];
    award?: string;
    /** Image id in /public/images */
    image: string;
    imageAlt: string;
    imageFit?: 'cover' | 'contain';
    current?: boolean;
}

export const researchProjects: ResearchProject[] = [
    {
        id: 'ar-narratives',
        title: 'Locative AR narratives',
        summary: 'A method for collecting people\'s experiences of a place, turning them into augmented reality stories with theatre and architecture experts, and moving those stories to new buildings.',
        organization: 'GEM Lab, Dalhousie University',
        location: 'Halifax, Canada',
        period: '2023 to now',
        facts: [
            { label: 'Participants', value: '48' },
            { label: 'Headset', value: 'HoloLens 2' },
            { label: 'Published', value: 'ICIDS 2025' },
        ],
        image: 'dalhousie-goldberg-cs-building',
        imageAlt: 'Glass facade of the Goldberg Computer Science Building at Dalhousie University',
        current: true,
    },
    {
        id: 'bctap',
        title: 'BCtap',
        summary: 'Build Change\'s technical assistance platform. It covers the six steps of the housing construction value chain, including assessment, design, financing and supervision.',
        organization: 'Build Change',
        location: 'Used in 26+ countries',
        period: '2021 to 2024',
        facts: [
            { label: 'Countries', value: '26+' },
            { label: 'Disasters', value: '40+' },
            { label: 'Steps covered', value: '6' },
        ],
        image: 'yt-i2C4f3fzVOo',
        imageAlt: 'Still from Build Change\'s video about the BCtap platform',
    },
    {
        id: 'isac-simo',
        title: 'ISAC-SIMO',
        summary: 'An open-source app that checks construction quality from a phone photo of rebar or a masonry wall and answers go or no-go. Funded by IBM and hosted by the Linux Foundation.',
        organization: 'Build Change, IBM, Linux Foundation',
        location: 'Open source',
        period: '2020 to 2021',
        facts: [
            { label: 'Host', value: 'Linux Foundation' },
            { label: 'Grant', value: 'IBM' },
            { label: 'Licence', value: 'Apache-2.0' },
        ],
        image: 'isac-overview',
        imageAlt: 'Diagram of the ISAC-SIMO photo check workflow',
        imageFit: 'contain',
    },
    {
        id: 'pd3r',
        title: 'PD3R',
        summary: 'An image model, trained on 2,000+ synthetic and real photos, that tells a family whether an earthquake-damaged house can be retrofitted instead of rebuilt.',
        organization: 'Build Change, IBM Call for Code',
        location: 'Nepal and Colombia',
        period: '2018',
        facts: [
            { label: 'Call for Code', value: '2nd of 2,500+' },
            { label: 'Prize', value: 'US$25,000' },
        ],
        award: 'Second place, IBM Call for Code 2018',
        image: 'pd3r-field-house-front',
        imageAlt: 'Two-storey stone masonry house in Nepal photographed for the PD3R dataset',
    },
];
