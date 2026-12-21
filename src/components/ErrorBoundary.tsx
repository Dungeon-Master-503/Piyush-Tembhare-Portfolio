/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = { hasError: false };
  public declare props: Readonly<ErrorBoundaryProps>;

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application error boundary caught:", error, info.componentStack);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#14090c] text-[#f5f0d6] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl border border-[#362026] bg-[#201115] p-8 text-center space-y-4">
            <h1 className="font-display text-3xl font-bold text-[#eba294]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#d7cfbe]">
              An unexpected error interrupted the page. Please reload to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-md bg-[#f5f0d6] px-5 py-2.5 text-xs font-semibold text-[#14090c] hover:bg-[#eba294] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
