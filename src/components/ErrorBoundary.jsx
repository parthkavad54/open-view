import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="p-8 rounded-2xl bg-white border border-[#E4DFD5] text-center">
            <h3 className="font-display text-lg font-bold text-[#1B1B1A] mb-2">
              Unable to load interactive view
            </h3>
            <p className="text-sm text-[#5C5B57]">
              Please refresh the page or view on a WebGL-supported browser.
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
