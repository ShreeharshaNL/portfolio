import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Unhandled app error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#f1f0eb',
            color: '#141414',
            fontFamily: '"Instrument Sans", system-ui, sans-serif',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div style={{ maxWidth: '420px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 500, marginBottom: '12px' }}>
              Something went wrong.
            </h2>
            <p style={{ color: '#6f6d67', fontSize: '15px', marginBottom: '20px', lineHeight: 1.5 }}>
              Reload the page to restore the interface.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                backgroundColor: '#141414',
                color: '#ffffff',
                border: 'none',
                padding: '12px 20px',
                cursor: 'pointer',
                borderRadius: '2px',
                fontSize: '14px',
                fontWeight: 500,
              }}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function mountApp() {
  const container = document.getElementById('root');
  if (!container) return;
  ReactDOM.createRoot(container).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
