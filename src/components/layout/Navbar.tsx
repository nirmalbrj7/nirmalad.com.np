import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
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

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const linkClass = ({ isActive }: { isActive: boolean }) => cn(
        'px-2 py-1.5 text-[0.9rem] whitespace-nowrap transition-colors',
        isActive
            ? 'text-ink underline decoration-teal-600 decoration-2 underline-offset-[6px]'
            : 'text-charcoal-600 hover:text-ink',
    );

    return (
        <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-sm border-b border-rule">
            <nav aria-label="Main" className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="font-display font-semibold text-[1.05rem] tracking-tight text-ink">
                        Nirmal Adhikari
                    </Link>

                    <div className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => (
                            <NavLink key={item.path} to={item.path} className={linkClass}>
                                {item.name}
                            </NavLink>
                        ))}
                        <button
                            onClick={openSearch}
                            className="ml-3 inline-flex items-center gap-2 rounded-md border border-rule px-2.5 py-1.5 text-sm text-charcoal-500 hover:border-charcoal-300 hover:text-ink transition-colors"
                            aria-label="Search the site"
                        >
                            <Search size={15} aria-hidden="true" />
                            <kbd className="font-sans text-xs text-charcoal-400">Ctrl K</kbd>
                        </button>
                    </div>

                    <div className="lg:hidden flex items-center gap-1">
                        <button
                            onClick={openSearch}
                            className="p-2.5 rounded-md text-charcoal-700 hover:bg-sand-100"
                            aria-label="Search the site"
                        >
                            <Search size={20} />
                        </button>
                        <button
                            onClick={() => setIsOpen((v) => !v)}
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                            className="p-2.5 rounded-md text-charcoal-700 hover:bg-sand-100"
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

                {isOpen && (
                    <ul id="mobile-menu" className="lg:hidden border-t border-rule py-2">
                        <li>
                            <NavLink to="/" end className={({ isActive }) => cn('block py-3 text-lg', isActive ? 'text-ink font-semibold' : 'text-charcoal-700')}>
                                Home
                            </NavLink>
                        </li>
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) => cn('block py-3 text-lg border-t border-rule/70', isActive ? 'text-ink font-semibold' : 'text-charcoal-700')}
                                >
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                )}
            </nav>
        </header>
    );
}
