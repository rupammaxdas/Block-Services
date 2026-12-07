import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FBF9F5] p-6 text-[#1C1917]">
          <div className="max-w-md border border-stone-200 bg-white p-6 text-center">
            <h1 className="font-serif text-xl font-semibold text-stone-900">
              Unable to load Block Services
            </h1>
            <p className="mt-2 text-sm text-stone-600">
              A browser storage or rendering issue prevented the page from loading cleanly.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  window.localStorage.removeItem('block_services_assam_applications_v1');
                } catch {
                  // Ignore storage errors
                }
                window.location.reload();
              }}
              className="mt-4 min-h-10 bg-[#14532D] px-4 py-2 text-sm font-medium text-white hover:bg-[#166534]"
            >
              Reset &amp; Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
