import type { ReactNode } from 'react';
import { SkipLink } from '@nirmal/design-system-react';
import Navbar from './Navbar';
import Footer from './Footer';
import CommandPalette from '../ui/CommandPalette';

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col">
            <SkipLink href="#content" />
            <Navbar />
            <CommandPalette />
            <main id="content" tabIndex={-1} className="flex-grow outline-none">
                {children}
            </main>
            <Footer />
        </div>
    );
}
