import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader, Section } from '@/components/ui/Page';

const EMAIL = 'contact@nirmalad.com.np';

const profiles = [
    { label: 'Google Scholar', detail: 'Papers and citations', href: 'https://scholar.google.com/citations?user=3HxpopEAAAAJ&hl=en' },
    { label: 'ORCID', detail: '0000-0003-1555-7867', href: 'https://orcid.org/0000-0003-1555-7867' },
    { label: 'GitHub', detail: 'nirmalbrj7', href: 'https://github.com/nirmalbrj7' },
    { label: 'LinkedIn', detail: 'nirmalbrj7', href: 'https://www.linkedin.com/in/nirmalbrj7/' },
];

const topics = [
    { title: 'Research collaboration', text: 'AR and VR, locative storytelling, HCI studies.', to: '/research' },
    { title: 'Teaching and guest lectures', text: 'Programming, web development, networking, GIS and HCI.', to: '/academic' },
    { title: 'Software for housing recovery', text: 'Platforms, information systems and machine learning for reconstruction programmes.', to: '/projects' },
    { title: 'Open source', text: 'Browser extensions, npm packages and Spatial OS.', to: '/open-source' },
];

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard unavailable; the mailto link still works */
        }
    };

    return (
        <>
            <PageHeader title="Contact">
                <p>Email is the best way to reach me. I'm in Halifax, Nova Scotia, on Atlantic Time (UTC−4, or UTC−3 in summer).</p>
            </PageHeader>

            <Section title="Email">
                <p className="text-2xl md:text-3xl font-semibold tracking-tight break-all">
                    <a href={`mailto:${EMAIL}`} className="link decoration-2">{EMAIL}</a>
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                    <a href={`mailto:${EMAIL}`} className="btn-solid">Write an email</a>
                    <button onClick={copyEmail} className="btn-line">{copied ? 'Copied' : 'Copy address'}</button>
                    <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
                </div>
            </Section>

            <Section title="What to write about">
                <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                    {topics.map((t) => (
                        <li key={t.title}>
                            <Link to={t.to} className="font-semibold link">{t.title}</Link>
                            <p className="mt-1 text-charcoal-600">{t.text}</p>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="Profiles">
                <ul className="divide-y divide-rule border-y border-rule">
                    {profiles.map((p) => (
                        <li key={p.label}>
                            <a href={p.href} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-4 py-3.5 hover:text-teal-700">
                                <span className="font-semibold">{p.label}</span>
                                <span className="text-sm text-charcoal-500">{p.detail}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </Section>
        </>
    );
}
