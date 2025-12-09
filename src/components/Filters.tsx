import type { Dispatch, SetStateAction } from 'react'
import type { Filter } from '../types'

type Props = {
  filter: Filter
  setFilter: Dispatch<SetStateAction<Filter>>
  remaining: number
}

const Filters = ({ filter, setFilter, remaining }: Props) => {
  return (
    <div className="controls">
      <div className="filters">
        {(['all', 'active', 'done'] as Filter[]).map((option) => (
          <button
            key={option}
            className={filter === option ? 'active' : ''}
            onClick={() => setFilter(option)}
          >
            {option === 'all' && 'All'}
            {option === 'active' && 'Active'}
            {option === 'done' && 'Completed'}
          </button>
        ))}
      </div>
      <span className="counter">
        {remaining} {remaining === 1 ? 'task' : 'tasks'} left
      </span>
    </div>
  )
}

export default Filters

