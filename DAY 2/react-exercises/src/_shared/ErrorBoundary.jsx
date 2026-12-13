import { Component } from 'react';

/**
 * Page infrastructure, not an exercise.
 * Catches a crash inside ONE exercise box, so the rest of the page keeps working.
 * (React has no hook for catching render errors, so this is a class component.)
 */
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error(`[${this.props.label}] crashed:`, error);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="exercise__crash" role="alert">
          <strong>This exercise crashed.</strong> The rest of the page still works.
          <pre>{String(this.state.error?.message ?? this.state.error)}</pre>
          Fix the code, then press ↺ at the top of the box.
        </div>
      );
    }
    return this.props.children;
  }
}
