import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Something unexpected occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EDE2CF] text-[#49392C] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#F6EFE3] border border-[#DCCBB1] rounded-xl p-8 text-center shadow-sm">
            <h1 className="font-serif text-2xl font-semibold text-[#49392C] mb-2">
              Tara Imitation Jewelry
            </h1>
            <p className="text-sm text-[#796750] mb-6 leading-relaxed">
              We encountered a momentary interruption while loading this page. Please reload to continue browsing our collection.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#695441] text-[#F6EFE3] text-sm font-medium rounded-lg hover:bg-[#554233] transition-colors"
            >
              Reload Storefront
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
