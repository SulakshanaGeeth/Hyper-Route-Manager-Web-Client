import { useOrderStatusCounts } from '../hooks/useOrderStatusCounts'
import { ORDER_STATUSES } from '../types'

export function Dashboard() {
  const { data, updatedAt, live } = useOrderStatusCounts()
  const largest = data ? Math.max(1, ...Object.values(data.counts)) : 1
  const show = (value: number | undefined) => value?.toLocaleString() ?? '–'

  return (
    <main className="dashboard">
      <header>
        <h1>Hyper Route Manager</h1>
        <p className="connection" role="status">
          <span className={live ? 'dot dot-live' : 'dot'} aria-hidden="true" />
          {live ? 'Live' : 'Disconnected, retrying'}
          {updatedAt && ` · updated ${updatedAt.toLocaleTimeString()}`}
        </p>
      </header>

      <section className="tiles" aria-label="Orders by state">
        <article className="tile">
          <h2>Total orders</h2>
          <p>{show(data?.total)}</p>
        </article>
        {ORDER_STATUSES.map(({ key, label }) => (
          <article className="tile" key={key}>
            <h2>{label}</h2>
            <p>{show(data?.counts[key])}</p>
          </article>
        ))}
      </section>

      {data && (
        <section className="card">
          <h2>Order pipeline</h2>
          <ul className="bars">
            {ORDER_STATUSES.map(({ key, label }) => {
              const count = data.counts[key]
              const share = data.total ? Math.round((count / data.total) * 100) : 0
              return (
                <li key={key} title={`${label}: ${count} orders (${share}% of total)`}>
                  <span>{label}</span>
                  <span className="track">
                    <span className="bar" style={{ width: `${(count / largest) * 100}%` }} />
                  </span>
                  <span className="value">{count.toLocaleString()}</span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </main>
  )
}
