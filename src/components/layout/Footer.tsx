import { Link } from 'react-router-dom';

const EMAIL = 'contact@nirmalad.com.np';

const siteLinks = [
    { name: 'Research', path: '/research' },
    { name: 'Projects', path: '/projects' },
    { name: 'Open source', path: '/open-source' },
    { name: 'Publications', path: '/publications' },
    { name: 'Teaching', path: '/academic' },
    { name: 'Awards and service', path: '/recognition' },
    { name: 'Writing', path: '/blog' },
    { name: 'CV', path: '/cv' },
];

const elsewhere = [
    { name: 'Google Scholar', href: 'https://scholar.google.com/citations?user=3HxpopEAAAAJ&hl=en' },
    { name: 'ORCID', href: 'https://orcid.org/0000-0003-1555-7867' },
    { name: 'GitHub', href: 'https://github.com/nirmalbrj7' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nirmalbrj7/' },
    { name: 'Twitter', href: 'https://twitter.com/nirmalbrj7' },
];

export default function Footer() {
    return (
        <footer className="mt-24 border-t border-rule bg-white">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
                <div>
                    <p className="font-display font-semibold text-lg text-ink">Nirmal Adhikari</p>
                    <p className="mt-2 text-charcoal-600 max-w-sm">
                        PhD researcher in computer science at Dalhousie University, Halifax, Nova Scotia.
                    </p>
                    <p className="mt-5">
                        <a href={`mailto:${EMAIL}`} className="link text-lg">{EMAIL}</a>
                    </p>
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-charcoal-500 mb-3">On this site</h2>
                    <ul className="space-y-1.5">
                        {siteLinks.map((l) => (
                            <li key={l.path}>
                                <Link to={l.path} className="text-charcoal-700 hover:text-teal-700">{l.name}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-charcoal-500 mb-3">Elsewhere</h2>
                    <ul className="space-y-1.5">
                        {elsewhere.map((l) => (
                            <li key={l.name}>
                                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-charcoal-700 hover:text-teal-700">{l.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="border-t border-rule">
                <p className="max-w-6xl mx-auto px-5 sm:px-8 py-5 text-sm text-charcoal-500">
                    © {new Date().getFullYear()} Nirmal Adhikari. Photos are credited where they appear.
                </p>
            </div>
        </footer>
    );
}
