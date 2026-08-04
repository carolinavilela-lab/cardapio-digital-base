import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-[440px] mx-auto min-h-screen flex flex-col items-center justify-center gap-4 px-8 text-center">
          <p className="font-brand font-bold text-[18px] text-neutral-900">Algo deu errado</p>
          <p className="font-brand text-[13px] text-neutral-700">Recarregue a página para continuar.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-lg bg-primary text-white font-brand font-bold text-[14px] active:scale-[0.99] transition-transform"
          >
            Recarregar
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
