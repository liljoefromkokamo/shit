'use client'

import React from 'react'

interface ErrorBoundaryProps {
  children: React.ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-obsidian">
          <div className="text-center">
            <p className="text-solargold text-2xl font-serif mb-4">Cosmic Alignment Failed</p>
            <p className="text-white/60 mb-8">The universe experienced a momentary disruption.</p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="px-6 py-3 bg-solargold text-obsidian font-bold rounded-lg hover:bg-yellow-300"
            >
              Try Again
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
