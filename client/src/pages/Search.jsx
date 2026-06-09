import { Search as SearchIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { searchMulti } from '../api/movies.js'
import { Catalog } from './Movies.jsx'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const [input, setInput] = useState(params.get('q') || '')
  const [debounced, setDebounced] = useState(input)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(input)
      if (input) setParams({ q: input })
    }, 300)
    return () => clearTimeout(timer)
  }, [input, setParams])

  const results = useQuery({
    queryKey: ['search', debounced],
    queryFn: () => searchMulti(debounced),
    enabled: debounced.length > 1
  })
  const items = (results.data?.results || []).filter((item) => ['movie', 'tv'].includes(item.media_type)).filter((item) => filter === 'all' || item.media_type === filter)

  return (
    <div className="min-h-screen bg-vault-bg px-4 pb-16 pt-28 md:px-12">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center">
        <label className="flex min-h-14 flex-1 items-center gap-3 rounded-md border border-white/10 bg-vault-surface px-4">
          <SearchIcon className="h-5 w-5 text-vault-muted" />
          <input className="w-full bg-transparent text-lg outline-none" placeholder="Search movies, shows, people" value={input} onChange={(event) => setInput(event.target.value)} autoFocus />
        </label>
        <div className="flex gap-2">
          {[['all', 'All'], ['movie', 'Movies'], ['tv', 'TV Shows']].map(([value, label]) => <button className={`rounded-md px-4 py-3 font-bold ${filter === value ? 'bg-vault-red' : 'bg-white/10'}`} onClick={() => setFilter(value)} key={value}>{label}</button>)}
        </div>
      </div>
      <Catalog title={debounced ? `Results for "${debounced}"` : 'Search'} items={items} loading={results.isFetching} />
    </div>
  )
}
