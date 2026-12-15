import { useNavigate } from 'react-router-dom';
import { ModeSwitch, SiteFooter, type FooterColumn } from '@nirmal/design-system-react';
import { Link } from '@/components/ds/links';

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
    const navigate = useNavigate();
    const columns: FooterColumn[] = [
        {
            label: 'On this site',
            links: siteLinks.map((l) => ({
                label: l.name,
                href: l.path,
                onClick: (e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    navigate(l.path);
                },
            })),
        },
        { label: 'Elsewhere', links: elsewhere.map((l) => ({ label: l.name, href: l.href, external: true })) },
    ];

    return (
        <SiteFooter
            intro={
                <>
                    <p className="nds-h4">Nirmal Adhikari</p>
                    <p className="nds-text-muted">PhD researcher in computer science at Dalhousie University, Halifax, Nova Scotia.</p>
                    <p className="nds-body-lg"><Link href={`mailto:${EMAIL}`}>{EMAIL}</Link></p>
                </>
            }
            columns={columns}
            base={
                <>
                    <p>© {new Date().getFullYear()} Nirmal Adhikari. Photos are credited where they appear.</p>
                    <ModeSwitch size="sm" label="Display mode" />
                </>
            }
        />
    );
}
