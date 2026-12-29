/**
 * Stage specifications: https://www.isro.gov.in/PSLV_CON.html
 * Times, altitudes and velocities: planned profile in the PSLV-C59 brochure,
 * https://www.isro.gov.in/media_isro/pdf/PSLVC59/PSLV_C59_Brochure.pdf
 */

export type Fact = { label: string; value: string }

export type StagePanel = {
  id: string
  title: string
  /** Seconds after lift-off at which this stage ignites or event happens. */
  ignitionSeconds: number
  /** Altitude at that moment, in kilometres. */
  altitudeKm: number
  body: string
  facts: Fact[]
}

export const vehicleFacts: Fact[] = [
  { label: 'Height', value: '44.4 m' },
  { label: 'Lift-off mass', value: '320 t' },
  { label: 'Payload to 600 km polar orbit', value: '1,750 kg' },
  { label: 'First flight', value: '20 Sept 1993' },
]

export const stagePanels: StagePanel[] = [
  {
    id: 'ps1',
    title: 'Six boosters and a solid core',
    ignitionSeconds: 0,
    altitudeKm: 0,
    body: 'The first stage carries 139 tonnes of solid propellant. Four strap-on boosters light on the pad and two more light 25 seconds into the flight. All six drop away before the core does.',
    facts: [
      { label: 'Motor', value: 'S139 with six strap-ons' },
      { label: 'Propellant', value: 'Solid, HTPB' },
      { label: 'Max thrust', value: '4,800 kN, plus 719 kN per strap-on' },
    ],
  },
  {
    id: 'ps2',
    title: 'Vikas takes over',
    ignitionSeconds: 109.9,
    altitudeKm: 58,
    body: 'The second stage switches to liquid propellant and a single Vikas engine. It burns for about two and a half minutes and more than doubles the vehicle’s speed.',
    facts: [
      { label: 'Engine', value: 'Vikas' },
      { label: 'Propellant', value: 'Liquid, UDMH + N₂O₄' },
      { label: 'Max thrust', value: '799 kN' },
    ],
  },
  {
    id: 'heat-shield',
    title: 'The heat shield lets go',
    ignitionSeconds: 184.6,
    altitudeKm: 115,
    body: 'With the thickest air far below, the satellites no longer need protection. The heat shield splits in two and falls away while the second stage is still burning.',
    facts: [
      { label: 'Speed', value: '3.2 km/s' },
      { label: 'Engine firing', value: 'Vikas' },
    ],
  },
  {
    id: 'ps3',
    title: 'Back to solid',
    ignitionSeconds: 263.58,
    altitudeKm: 166,
    body: 'The third stage is a compact solid motor that fires once the dense atmosphere is far below. By the time it separates, the vehicle is travelling at about 7.6 km/s.',
    facts: [
      { label: 'Motor', value: 'S7' },
      { label: 'Propellant', value: 'Solid, HTPB' },
      { label: 'Max thrust', value: '240 kN' },
    ],
  },
  {
    id: 'ps4',
    title: 'Two small engines, one precise orbit',
    ignitionSeconds: 499.62,
    altitudeKm: 350,
    body: 'The fourth stage has the least thrust and the longest burn. Its twin liquid engines fire for more than eight minutes to place the satellites in their planned orbit.',
    facts: [
      { label: 'Engines', value: '2 × PS-4' },
      { label: 'Propellant', value: 'Liquid, MMH + MON' },
      { label: 'Max thrust', value: '2 × 7.3 kN' },
    ],
  },
]

export const separation = {
  seconds: 1122.48,
  altitudeKm: 1268,
}

export type ProfilePoint = {
  seconds: number
  altitudeKm: number
  /** Inertial velocity, in metres per second. */
  velocityMs: number
}

/** Planned PSLV-C59 flight profile, in time order. */
export const flightProfile: ProfilePoint[] = [
  { seconds: 0, altitudeKm: 0.024, velocityMs: 451.9 },
  { seconds: 25, altitudeKm: 2.761, velocityMs: 598.5 },
  { seconds: 69.9, altitudeKm: 24.739, velocityMs: 1416.4 },
  { seconds: 109.9, altitudeKm: 58.428, velocityMs: 2307.2 },
  { seconds: 184.6, altitudeKm: 114.838, velocityMs: 3205.2 },
  { seconds: 263.58, altitudeKm: 165.825, velocityMs: 5187.4 },
  { seconds: 499.62, altitudeKm: 349.967, velocityMs: 7596 },
  { seconds: 1015.48, altitudeKm: 1005.005, velocityMs: 9855.3 },
  { seconds: 1122.48, altitudeKm: 1267.901, velocityMs: 9673.1 },
]

/** Estimates altitude and velocity between the points of the flight profile. */
export function sampleProfile(seconds: number): ProfilePoint {
  const nextIndex = flightProfile.findIndex((point) => point.seconds > seconds)
  const previous = flightProfile[nextIndex - 1]
  const next = flightProfile[nextIndex]
  const ratio = (seconds - previous.seconds) / (next.seconds - previous.seconds)

  return {
    seconds,
    altitudeKm: previous.altitudeKm + (next.altitudeKm - previous.altitudeKm) * ratio,
    velocityMs: previous.velocityMs + (next.velocityMs - previous.velocityMs) * ratio,
  }
}

/** Mission time of each home page panel, starting with the pad. */
const panelSeconds = [
  0,
  ...stagePanels.map((panel) => panel.ignitionSeconds),
  separation.seconds,
]

/** Converts scroll progress (0 to 1) to seconds after lift-off. */
export function secondsAtProgress(progress: number): number {
  const position = progress * (panelSeconds.length - 1)
  const index = Math.min(Math.floor(position), panelSeconds.length - 2)
  const start = panelSeconds[index]
  return start + (panelSeconds[index + 1] - start) * (position - index)
}

/** Formats seconds after lift-off as mission time, e.g. 263.58 -> "T+4:24". */
export function formatMissionTime(seconds: number): string {
  const total = Math.round(seconds)
  const minutes = Math.floor(total / 60)
  const rest = String(total % 60).padStart(2, '0')
  return `T+${minutes}:${rest}`
}
