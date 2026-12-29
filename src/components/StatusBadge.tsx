import type { MovieStatus } from '../types/movie'

const LABELS: Record<MovieStatus, string> = {
  watchlist: 'Want to watch',
  watched: 'Watched',
}

interface StatusBadgeProps {
  status: MovieStatus
}

function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`badge badge-${status}`}>{LABELS[status]}</span>
}

export default StatusBadge