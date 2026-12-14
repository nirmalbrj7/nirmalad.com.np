import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CommandPalette from '../ui/CommandPalette';

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-paper text-ink">
            <a
                href="#content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-ink focus:text-white"
            >
                Skip to content
            </a>

            <Navbar />
            <CommandPalette />

            <main id="content" className="flex-grow">
                {children}
            </main>

            <Footer />
        </div>
    );
}
