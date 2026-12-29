import { Link, createFileRoute } from '@tanstack/react-router'

import { FactList } from '#/components/FactList'
import { LiveTelemetry } from '#/components/LiveTelemetry'
import { Rocket } from '#/components/Rocket'
import {
  formatMissionTime,
  separation,
  stagePanels,
  vehicleFacts,
} from '#/data/flight'
import { missions } from '#/data/missions'
import { useActivePanel } from '#/hooks/useActivePanel'
import { usePanelKeys } from '#/hooks/usePanelKeys'
import { useScrollProgress } from '#/hooks/useScrollProgress'

export const Route = createFileRoute('/')({ component: Home })

function Telemetry({ seconds, altitudeKm }: { seconds: number; altitudeKm: number }) {
  return (
    <p className="telemetry">
      <span>{formatMissionTime(seconds)}</span>
      <span>{altitudeKm.toLocaleString('en-IN')} km up</span>
    </p>
  )
}

function Home() {
  const { containerRef, activePanel } = useActivePanel<HTMLElement>()
  const progress = useScrollProgress(containerRef)
  usePanelKeys(containerRef, activePanel)

  return (
    <>
      <main ref={containerRef} className="ascent" data-active={activePanel}>
        <div className="panels">
          <header className="panel" data-panel={0}>
            <h1>PSLV</h1>
            <p className="lead">
              India’s Polar Satellite Launch Vehicle reaches orbit on four stages,
              alternating solid and liquid propellant. Scroll to follow one flight up
              from the pad, or press J and K to step through it.
            </p>
            <FactList facts={vehicleFacts} />
            <p>
              <Link to="/missions">
                Notable missions, from {missions[0].vehicle} to{' '}
                {missions[missions.length - 1].vehicle}
              </Link>
            </p>
            <p>
              <Link to="/planner">Plan your own payload</Link>
            </p>
          </header>

          {stagePanels.map((stage, index) => (
            <section
              key={stage.id}
              className="panel"
              data-panel={index + 1}
              aria-labelledby={stage.id}
            >
              <Telemetry
                seconds={stage.ignitionSeconds}
                altitudeKm={stage.altitudeKm}
              />
              <h2 id={stage.id}>{stage.title}</h2>
              <p>{stage.body}</p>
              <FactList facts={stage.facts} />
            </section>
          ))}

          <section
            className="panel"
            data-panel={stagePanels.length + 1}
            aria-labelledby="orbit"
          >
            <Telemetry
              seconds={separation.seconds}
              altitudeKm={separation.altitudeKm}
            />
            <h2 id="orbit">Satellites away</h2>
            <p>
              This is the flight plan for PSLV-C59, which carried Proba-3, a pair of
              European Space Agency satellites built to fly in precise formation. From
              pad to separation takes less than 19 minutes.
            </p>
          </section>
        </div>

        <div className="rocket-column">
          <Rocket activePanel={activePanel} />
          <LiveTelemetry progress={progress} />
        </div>
      </main>

      <footer className="site-footer">
        <p>
          Stage figures come from{' '}
          <a href="https://www.isro.gov.in/PSLV_CON.html">ISRO’s PSLV page</a>. Times
          and altitudes are the planned values in the{' '}
          <a href="https://www.isro.gov.in/media_isro/pdf/PSLVC59/PSLV_C59_Brochure.pdf">
            PSLV-C59 brochure
          </a>
          . The rocket is not drawn to scale.
        </p>
        <p>An unofficial project, not affiliated with ISRO.</p>
      </footer>
    </>
  )
}
