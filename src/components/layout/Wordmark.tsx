import { Link } from 'react-router-dom'

export function Wordmark({ light = false }: { light?: boolean }) {
  return <Link to="/" className={`wordmark${light ? ' wordmark-light' : ''}`} aria-label="Coral Interiors home">
    <span className="wordmark-mark" aria-hidden="true">C</span>
    <span className="wordmark-type"><span>CORAL</span><small>INTERIORS</small></span>
  </Link>
}

