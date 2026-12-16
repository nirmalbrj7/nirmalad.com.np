import type React from 'react';
import { isExternal, useSpaClick } from './spa';
import { Button, Link as NdsLink, type ButtonProps, type LinkProps } from '@nirmal/design-system-react';

/** The design system's Link: site pages move in the app, other sites open in a new tab. */
export function Link({ href, onClick, external, ...rest }: LinkProps & { href: string }) {
    const spa = useSpaClick(href);
    return (
        <NdsLink
            {...rest}
            href={href}
            external={external ?? isExternal(href)}
            onClick={(e) => { onClick?.(e); spa(e); }}
        />
    );
}

/** The design system's Button drawn as a link. */
export function ButtonLink({ href, onClick, ...rest }: ButtonProps & { href: string }) {
    const spa = useSpaClick(href);
    const ext = isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return <Button {...ext} {...(rest as object)} href={href} onClick={(e: React.MouseEvent<HTMLElement>) => { (onClick as ((e: React.MouseEvent<HTMLElement>) => void) | undefined)?.(e); spa(e); }} />;
}

/**
 * A plain anchor for places where the design system already styles the link,
 * such as an Entry title. Site pages move in the app; other sites open in a new tab.
 */
export function Anchor({ href, children, onClick, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
    const spa = useSpaClick(href);
    const ext = isExternal(href);
    return (
        <a
            {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            {...rest}
            href={href}
            onClick={(e) => { onClick?.(e); spa(e); }}
        >
            {children}
            {ext && <span className="nds-visually-hidden"> (opens in a new tab)</span>}
        </a>
    );
}

