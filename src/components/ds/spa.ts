import type React from 'react';
import { useNavigate } from 'react-router-dom';

/** True for links that leave the site (they open in a new tab). */
export const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** Lets a plain <a href="/..."> move within the app without a full page load. */
export function useSpaClick(href?: string) {
    const navigate = useNavigate();
    return (e: React.MouseEvent<HTMLElement>) => {
        if (!href || !href.startsWith('/') || href.startsWith('//')) return;
        if (/\.[a-z0-9]{2,4}$/i.test(href)) return; // files such as the CV PDF
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(href);
    };
}

/**
 * For design system parts that render their own anchors (Breadcrumbs, ListItem):
 * put it on onClickCapture so links to site pages move in the app.
 */
export function useSpaCapture() {
    const navigate = useNavigate();
    return (e: React.MouseEvent<HTMLElement>) => {
        const a = (e.target as HTMLElement).closest('a');
        const href = a?.getAttribute('href');
        if (!a || !href || a.target === '_blank' || !href.startsWith('/') || href.startsWith('//')) return;
        if (/\.[a-z0-9]{2,4}$/i.test(href)) return;
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(href);
    };
}
