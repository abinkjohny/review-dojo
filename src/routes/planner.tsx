import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'

import { FactList } from '#/components/FactList'
import {
  DEFAULT_ADAPTER_KG,
  emptyPlan,
  examplePlans,
  formatKg,
  orbits,
  summarisePlan,
} from '#/data/planner'
import type { Orbit, Satellite } from '#/data/planner'
import { useSavedPlan } from '#/hooks/useSavedPlan'
import { getPlan } from '#/server/plans'

export const Route = createFileRoute('/planner')({
  head: () => ({ meta: [{ title: 'PSLV payload planner' }] }),
  component: Planner,
})

function Planner() {
  const [plan, setPlan] = useSavedPlan()
  const [status, setStatus] = useState<'idle' | 'loading' | 'failed'>('idle')
  const summary = summarisePlan(plan)

  async function loadExample(id: string) {
    setStatus('loading')
    try {
      setPlan(await getPlan({ data: { id } }))
      setStatus('idle')
    } catch {
      setStatus('failed')
    }
  }

  function addSatellite() {
    setPlan((current) => {
      const id = Math.max(0, ...current.satellites.map((satellite) => satellite.id)) + 1
      return {
        ...current,
        satellites: [...current.satellites, { id, name: '', massKg: 100 }],
      }
    })
  }

  function updateSatellite(id: number, changes: Partial<Satellite>) {
    setPlan((current) => ({
      ...current,
      satellites: current.satellites.map((satellite) =>
        satellite.id === id ? { ...satellite, ...changes } : satellite,
      ),
    }))
  }

  function removeSatellite(id: number) {
    setPlan((current) => ({
      ...current,
      satellites: current.satellites.filter((satellite) => satellite.id !== id),
    }))
  }

  return (
    <main className="missions">
      <Link to="/">Back to the launch</Link>
      <h1>Payload planner</h1>
      <p>Add satellites and see whether one PSLV can carry them all.</p>

      <div className="planner-examples">
        {examplePlans.map((example) => (
          <button key={example.id} type="button" onClick={() => loadExample(example.id)}>
            {example.label}
          </button>
        ))}
        <button type="button" onClick={() => setPlan(emptyPlan)}>
          Clear
        </button>
      </div>
      <p role="status">
        {status === 'loading' && 'Loading example'}
        {status === 'failed' && 'That example could not be loaded. Try again.'}
      </p>

      <div className="mission-controls">
        <label>
          Orbit
          <select
            value={plan.orbit}
            onChange={(event) => {
              const orbit = event.target.value as Orbit
              setPlan((current) => ({ ...current, orbit }))
            }}
          >
            {Object.entries(orbits).map(([id, orbit]) => (
              <option key={id} value={id}>
                {orbit.label}, up to {formatKg(orbit.capacityKg)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Adaptor mass (kg)
          <input
            type="number"
            min="0"
            value={plan.adapterKg ?? ''}
            placeholder={String(DEFAULT_ADAPTER_KG)}
            onChange={(event) => {
              const { value } = event.target
              const adapterKg = value === '' ? undefined : Math.max(0, Number(value))
              setPlan((current) => ({ ...current, adapterKg }))
            }}
          />
        </label>
      </div>

      {plan.satellites.map((satellite) => (
        <div key={satellite.id} className="mission-controls planner-satellite">
          <label>
            Satellite name
            <input
              value={satellite.name}
              onChange={(event) => updateSatellite(satellite.id, { name: event.target.value })}
            />
          </label>
          <label>
            Mass (kg)
            <input
              type="number"
              min="0"
              value={satellite.massKg}
              onChange={(event) =>
                updateSatellite(satellite.id, {
                  massKg: Math.max(0, Number(event.target.value)),
                })
              }
            />
          </label>
          <button type="button" onClick={() => removeSatellite(satellite.id)}>
            Remove
          </button>
        </div>
      ))}
      <div>
        <button type="button" onClick={addSatellite}>
          Add satellite
        </button>
      </div>

      <h2>
        {summary.fits
          ? `Fits, with ${formatKg(summary.marginKg)} to spare`
          : `Too heavy by ${formatKg(-summary.marginKg)}`}
      </h2>
      <FactList
        facts={[
          { label: 'Total payload', value: formatKg(summary.totalKg) },
          { label: 'Adaptor', value: formatKg(summary.adapterKg) },
          { label: 'Heaviest satellite', value: formatKg(summary.heaviestKg) },
          { label: 'Share of lift-off mass', value: `${summary.liftOffPercent.toFixed(2)}%` },
        ]}
      />

      <h2>Manifest</h2>
      <FactList
        facts={plan.satellites.map((satellite) => ({
          label: satellite.name || 'Unnamed satellite',
          value: formatKg(satellite.massKg),
        }))}
      />
    </main>
  )
}
