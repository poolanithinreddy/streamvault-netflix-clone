import { Component } from 'react'
import Button from './Button.jsx'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-vault-bg px-6 text-center">
          <h1 className="font-display text-6xl">StreamVault hit a snag</h1>
          <p className="mt-3 max-w-xl text-vault-muted">Refresh the app and try again. The interface is protected so one broken panel does not leave you stranded.</p>
          <Button className="mt-8" onClick={() => window.location.reload()}>Reload</Button>
        </div>
      )
    }
    return this.props.children
  }
}
