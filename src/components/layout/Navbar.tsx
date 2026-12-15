import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IconButton, Kbd, List, ListItem, Logo, NavBar, Sheet } from '@nirmal/design-system-react';
import { useSpaClick } from '@/components/ds/spa';
import { OPEN_PALETTE_EVENT } from '../ui/CommandPalette';

const openSearch = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

const navItems = [
    { name: 'Research', path: '/research' },
    { name: 'Projects', path: '/projects' },
    { name: 'Open source', path: '/open-source' },
    { name: 'Publications', path: '/publications' },
    { name: 'Teaching', path: '/academic' },
    { name: 'Writing', path: '/blog' },
    { name: 'CV', path: '/cv' },
    { name: 'Contact', path: '/contact' },
];

const isCurrent = (pathname: string, path: string) => pathname === path || pathname.startsWith(path + '/');

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const home = useSpaClick('/');

    useEffect(() => setMenuOpen(false), [pathname]);

    const go = (path: string) => (e: React.MouseEvent) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigate(path);
    };

    return (
        <>
            <NavBar
                className="site-navbar"
                navLabel="Main"
                start={
                    <a href="/" onClick={home} className="nds-logo site-brand" style={{ ['--nds-logo-size' as string]: '32px' }}>
                        <Logo size={32} aria-hidden="true" />
                        <span className="site-brand__name">Nirmal Adhikari</span>
                    </a>
                }
                links={navItems.map((item) => ({
                    label: item.name,
                    href: item.path,
                    current: isCurrent(pathname, item.path),
                    onClick: go(item.path),
                }))}
                actions={
                    <>
                        <button type="button" className="nds-btn nds-btn--ghost nds-btn--sm site-search" onClick={openSearch} aria-label="Search the site" aria-keyshortcuts="Control+K Meta+K /">
                            <span aria-hidden="true" className="site-search__label">Search</span>
                            <span aria-hidden="true" className="site-search__keys"><Kbd>Ctrl</Kbd> <Kbd>K</Kbd></span>
                        </button>
                        <IconButton icon="search" label="Search the site" className="site-search-icon" onClick={openSearch} />
                        <IconButton
                            icon="menu"
                            label="Menu"
                            className="site-menu-button"
                            aria-expanded={menuOpen}
                            aria-haspopup="dialog"
                            onClick={() => setMenuOpen(true)}
                        />
                    </>
                }
            />
            <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} title="Menu" side>
                <nav aria-label="Menu">
                    <List>
                        {[{ name: 'Home', path: '/' }, ...navItems].map((item) => (
                            <ListItem
                                key={item.path}
                                title={item.name}
                                href={item.path}
                                current={item.path === '/' ? pathname === '/' : isCurrent(pathname, item.path)}
                                onClick={go(item.path)}
                            />
                        ))}
                    </List>
                </nav>
            </Sheet>
        </>
    );
}
