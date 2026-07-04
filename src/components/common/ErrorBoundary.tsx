import { Component, type ErrorInfo, type PropsWithChildren, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary:', error, errorInfo)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="mx-auto mt-12 max-w-lg rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-700 dark:bg-red-950">
          <h2 className="text-lg font-semibold">Algo inesperado aconteceu.</h2>
          <p className="mt-2 text-sm">Recarregue a página para tentar novamente.</p>
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Recarregar
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
