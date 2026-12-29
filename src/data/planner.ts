/** Payload limits and lift-off mass: https://www.isro.gov.in/PSLV_CON.html */

export type Orbit = 'sspo' | 'sub-gto'

export type Satellite = { id: number; name: string; massKg: number }

export type Plan = {
  orbit: Orbit
  /**
   * Mass of the payload adaptor. Leave it out to use the default allowance;
   * 0 means the satellite is mounted without one.
   */
  adapterKg?: number
  satellites: Satellite[]
}

/** The most PSLV can carry to each orbit. */
export const orbits: Record<Orbit, { label: string; capacityKg: number }> = {
  sspo: { label: '600 km polar orbit', capacityKg: 1750 },
  'sub-gto': { label: 'Sub-GTO', capacityKg: 1425 },
}

/** Made-up payloads stored in content/plans. */
export const examplePlans = [
  { id: 'single-observer', label: 'One large satellite' },
  { id: 'rideshare', label: 'Rideshare' },
  { id: 'sub-gto-relay', label: 'Relay to Sub-GTO' },
]

export const emptyPlan: Plan = { orbit: 'sspo', satellites: [] }

export const DEFAULT_ADAPTER_KG = 50

/** Lift-off mass of the PSLV-XL, in tonnes. */
const LIFT_OFF_MASS_T = 320

export function summarisePlan(plan: Plan) {
  const { capacityKg } = orbits[plan.orbit]
  const adapterKg = plan.adapterKg || DEFAULT_ADAPTER_KG
  const masses = plan.satellites.map((satellite) => satellite.massKg)
  const totalKg = masses.reduce((sum, mass) => sum + mass, adapterKg)

  return {
    adapterKg,
    totalKg,
    fits: totalKg < capacityKg,
    marginKg: capacityKg - totalKg,
    heaviestKg: masses.sort().at(-1) ?? 0,
    /** Payload as a percentage of everything that leaves the pad. */
    liftOffPercent: totalKg / LIFT_OFF_MASS_T,
  }
}

export function formatKg(massKg: number): string {
  return `${massKg.toLocaleString('en-IN')} kg`
}
