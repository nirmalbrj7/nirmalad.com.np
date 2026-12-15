import { useState } from 'react';
import { Button, Card, CardBody, List, ListItem } from '@nirmal/design-system-react';
import { Anchor, ButtonLink } from '@/components/ds/links';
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
                <p className="nds-h3 break-all">
                    <Anchor href={`mailto:${EMAIL}`} className="site-title-link">{EMAIL}</Anchor>
                </p>
                <div className="flex flex-wrap gap-3">
                    <ButtonLink href={`mailto:${EMAIL}`} variant="primary" iconStart="mail">Write an email</ButtonLink>
                    <Button variant="secondary" iconStart={copied ? 'check' : 'copy'} onClick={copyEmail}>{copied ? 'Copied' : 'Copy address'}</Button>
                    <span className="nds-visually-hidden" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
                </div>
            </Section>

            <Section title="What to write about">
                <ul className="grid gap-4 sm:grid-cols-2">
                    {topics.map((t) => (
                        <li key={t.title} className="flex">
                            <Card className="flex-1"><CardBody className="gap-1">
                                <h3 className="nds-h4"><Anchor href={t.to} className="site-title-link">{t.title}</Anchor></h3>
                                <p className="nds-text-muted">{t.text}</p>
                            </CardBody></Card>
                        </li>
                    ))}
                </ul>
            </Section>

            <Section title="Profiles">
                <List>
                    {profiles.map((p) => (
                        <ListItem
                            key={p.label}
                            title={<Anchor href={p.href} className="site-title-link">{p.label}</Anchor>}
                            meta={p.detail}
                        />
                    ))}
                </List>
            </Section>
        </>
    );
}
