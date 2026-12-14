import { type ReactNode, Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import RouteErrorBoundary from './components/layout/RouteErrorBoundary';
import { LightboxProvider } from './components/media/Lightbox';

// Route-level code splitting: each page (and its heavy dependencies) loads on demand.
const Home = lazy(() => import('./pages/Home'));
const Academic = lazy(() => import('./pages/Academic'));
const Publications = lazy(() => import('./pages/Publications'));
const KeyProjects = lazy(() => import('./pages/KeyProjects'));
const Blog = lazy(() => import('./pages/Blog'));
const Recognition = lazy(() => import('./pages/Recognition'));
const Contact = lazy(() => import('./pages/Contact'));
const CV = lazy(() => import('./pages/CV'));
const OpenSource = lazy(() => import('./pages/OpenSource'));
const Research = lazy(() => import('./pages/Research'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const ResearchDetail = lazy(() => import('./pages/ResearchDetail'));

const PageFallback = () => (
    <div className="min-h-[60vh]" role="status" aria-label="Loading page" />
);

// Rendered only once the lazy page has loaded, so a failed chunk can't cause a reload loop.
const PageLoaded = () => {
    useEffect(() => {
        try { sessionStorage.removeItem('chunk-reload-attempted'); } catch { /* ignore */ }
    }, []);
    return null;
};

const titles: Record<string, string> = {
    '/': 'Nirmal Adhikari',
    '/academic': 'Teaching',
    '/publications': 'Publications',
    '/projects': 'Projects',
    '/blog': 'Writing',
    '/recognition': 'Awards and service',
    '/contact': 'Contact',
    '/cv': 'CV',
    '/research': 'Research',
    '/open-source': 'Open source',
};

// No page transition effect: the new page simply replaces the old one.
const Page = ({ children }: { children: ReactNode }) => {
    const { pathname } = useLocation();
    return (
        <RouteErrorBoundary resetKey={pathname}>
            <Suspense fallback={<PageFallback />}>
                {children}
                <PageLoaded />
            </Suspense>
        </RouteErrorBoundary>
    );
};

function AppRoutes() {
    const location = useLocation();

    // Scroll to top and set a default title on route change; detail pages refine the title.
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        const base = titles[location.pathname];
        if (base) document.title = location.pathname === '/' ? base : `${base} | Nirmal Adhikari`;
    }, [location.pathname]);

    return (
        <Routes location={location}>
            <Route path="/" element={<Page><Home /></Page>} />
            <Route path="/academic" element={<Page><Academic /></Page>} />
            <Route path="/publications" element={<Page><Publications /></Page>} />
            <Route path="/projects" element={<Page><KeyProjects /></Page>} />
            <Route path="/projects/:projectId" element={<Page><ProjectDetail /></Page>} />
            <Route path="/blog" element={<Page><Blog /></Page>} />
            <Route path="/recognition" element={<Page><Recognition /></Page>} />
            <Route path="/contact" element={<Page><Contact /></Page>} />
            <Route path="/cv" element={<Page><CV /></Page>} />
            <Route path="/research" element={<Page><Research /></Page>} />
            <Route path="/research/:projectId" element={<Page><ResearchDetail /></Page>} />
            <Route path="/open-source" element={<Page><OpenSource /></Page>} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

function App() {
    return (
        <Router>
            <LightboxProvider>
                <Layout>
                    <AppRoutes />
                </Layout>
            </LightboxProvider>
        </Router>
    )
}

export default App

