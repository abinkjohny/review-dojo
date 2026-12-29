import { formatMissionTime, sampleProfile, secondsAtProgress } from '#/data/flight'

/** Readout that follows the scroll position. The panels carry the same story as text. */
export function LiveTelemetry({ progress }: { progress: number }) {
  const seconds = secondsAtProgress(progress)
  const { altitudeKm, velocityMs } = sampleProfile(seconds)

  return (
    <div className="live-telemetry" aria-hidden="true">
      <span>{formatMissionTime(seconds)}</span>
      <span>{Math.round(altitudeKm).toLocaleString('en-IN')} km</span>
      <span>{(velocityMs / 1000).toFixed(1)} km/s</span>
    </div>
  )
}
