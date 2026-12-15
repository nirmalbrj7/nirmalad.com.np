import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button, EmptyState } from '@nirmal/design-system-react';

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
            <div className="site-container py-24">
                <EmptyState
                    headingLevel={2}
                    title="This page didn't load"
                    actions={
                        <Button
                            variant="primary"
                            iconStart="refresh"
                            onClick={() => {
                                try { sessionStorage.removeItem(RELOAD_FLAG); } catch { /* ignore */ }
                                window.location.reload();
                            }}
                        >
                            Reload
                        </Button>
                    }
                >
                    The site may have just been updated. Reload the page to try again.
                </EmptyState>
            </div>
        );
    }
}
