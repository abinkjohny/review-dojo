import { Link, createFileRoute } from '@tanstack/react-router'

import { formatLaunchDate, missions, selectMissions } from '#/data/missions'
import type { MissionSort } from '#/data/missions'

type MissionSearch = { q?: string; sort?: MissionSort }

export const Route = createFileRoute('/missions')({
  validateSearch: (search: Record<string, unknown>): MissionSearch => ({
    q: search.q === undefined ? undefined : String(search.q),
    sort: search.sort === 'satellites' ? 'satellites' : undefined,
  }),
  head: () => ({ meta: [{ title: 'Notable PSLV missions' }] }),
  component: Missions,
})

function Missions() {
  const { q = '', sort = 'date' } = Route.useSearch()
  const navigate = Route.useNavigate()

  const visible = selectMissions(q, sort)
  const count = visible.length === 1 ? '1 mission' : `${visible.length} missions`
  const summary = q ? `${count} for <strong>${q}</strong>` : count

  const updateSearch = (changes: MissionSearch) =>
    navigate({ search: (previous) => ({ ...previous, ...changes }), replace: true })

  return (
    <main className="missions">
      <Link to="/">Back to the launch</Link>
      <h1>Notable missions</h1>
      <p>
        A selection of PSLV flights, from {missions[0].vehicle} to{' '}
        {missions[missions.length - 1].vehicle}.
      </p>

      <div className="mission-controls">
        <label>
          Search
          <input
            type="search"
            defaultValue={q}
            onChange={(event) => updateSearch({ q: event.target.value || undefined })}
          />
        </label>
        <label>
          Sort by
          <select
            value={sort}
            onChange={(event) =>
              updateSearch({
                sort: event.target.value === 'satellites' ? 'satellites' : undefined,
              })
            }
          >
            <option value="date">Launch date</option>
            <option value="satellites">Satellites carried</option>
          </select>
        </label>
      </div>

      <p role="status" dangerouslySetInnerHTML={{ __html: summary }} />

      <div className="mission-table">
        <table>
          <thead>
            <tr>
              <th scope="col">Vehicle</th>
              <th scope="col">Payload</th>
              <th scope="col">Launched</th>
              <th scope="col">Satellites</th>
              <th scope="col">Outcome</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((mission) => (
              <tr key={mission.vehicle}>
                <th scope="row">{mission.vehicle}</th>
                <td>{mission.payload}</td>
                <td>
                  <time dateTime={mission.launchDate}>
                    {formatLaunchDate(mission.launchDate)}
                  </time>
                </td>
                <td>{mission.satellites}</td>
                <td>{mission.outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
