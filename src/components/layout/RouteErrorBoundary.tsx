import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
    children: ReactNode;
    /** Reset the boundary when the route changes */
    resetKey: string;
}

interface State {
    error: Error | null;
}

const RELOAD_FLAG = 'chunk-reload-attempted';

/**
 * Catches render errors in a page. After a redeploy, old lazy-loaded chunks disappear, so a
 * failed dynamic import triggers one automatic reload to fetch the new build.
 */
export default class RouteErrorBoundary extends Component<Props, State> {
    state: State = { error: null };

    static getDerivedStateFromError(error: Error): State {
        return { error };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        const isChunkError = /dynamically imported module|Loading chunk|Importing a module script failed/i.test(error.message);
        let alreadyTried = false;
        try {
            alreadyTried = sessionStorage.getItem(RELOAD_FLAG) === '1';
            if (isChunkError && !alreadyTried) sessionStorage.setItem(RELOAD_FLAG, '1');
        } catch {
            /* storage unavailable */
        }
        if (isChunkError && !alreadyTried) {
            window.location.reload();
            return;
        }
        console.error('Page failed to render', error, info.componentStack);
    }

    componentDidUpdate(prev: Props) {
        if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
    }

    render() {
        if (!this.state.error) return this.props.children;
        return (
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24">
                <div className="max-w-md">
                    <h1 className="font-display font-semibold text-2xl mb-2">This page didn't load</h1>
                    <p className="text-charcoal-600 mb-6">The site may have just been updated. Reload the page to try again.</p>
                    <button
                        onClick={() => {
                            try { sessionStorage.removeItem(RELOAD_FLAG); } catch { /* ignore */ }
                            window.location.reload();
                        }}
                        className="btn-solid"
                    >
                        <RefreshCw size={16} /> Reload
                    </button>
                </div>
            </div>
        );
    }
}
