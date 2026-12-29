/**
 * Stage specifications: https://www.isro.gov.in/PSLV_CON.html
 * Times, altitudes and velocities: planned profile in the PSLV-C59 brochure,
 * https://www.isro.gov.in/media_isro/pdf/PSLVC59/PSLV_C59_Brochure.pdf
 */

export type Fact = { label: string; value: string }

export type StagePanel = {
  id: string
  title: string
  /** Seconds after lift-off at which this stage ignites. */
  ignitionSeconds: number
  /** Altitude at ignition, in kilometres. */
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
    body: 'The second stage switches to liquid propellant and a single Vikas engine. About 115 km up, the heat shield splits in two and falls away, leaving the satellites exposed to space.',
    facts: [
      { label: 'Engine', value: 'Vikas' },
      { label: 'Propellant', value: 'Liquid, UDMH + N₂O₄' },
      { label: 'Max thrust', value: '799 kN' },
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

/** Formats seconds after lift-off as mission time, e.g. 263.58 -> "T+4:24". */
export function formatMissionTime(seconds: number): string {
  const total = Math.round(seconds)
  const minutes = Math.floor(total / 60)
  const rest = String(total % 60).padStart(2, '0')
  return `T+${minutes}:${rest}`
}
