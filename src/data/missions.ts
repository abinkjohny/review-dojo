/** Launch dates: https://www.isro.gov.in/media_isro/pdf/List_of_launches.pdf */

export type Mission = {
  vehicle: string
  payload: string
  /** Launch date as YYYY-MM-DD. */
  launchDate: string
  satellites: number
  outcome: 'Success' | 'Failure'
}

export type MissionSort = 'date' | 'satellites'

/** Notable PSLV flights, oldest first. */
export const missions: Mission[] = [
  { vehicle: 'PSLV-D1', payload: 'IRS-1E', launchDate: '1993-09-20', satellites: 1, outcome: 'Failure' },
  { vehicle: 'PSLV-D2', payload: 'IRS-P2', launchDate: '1994-10-15', satellites: 1, outcome: 'Success' },
  { vehicle: 'PSLV-C11', payload: 'Chandrayaan-1', launchDate: '2008-10-22', satellites: 1, outcome: 'Success' },
  { vehicle: 'PSLV-C25', payload: 'Mars Orbiter Mission', launchDate: '2013-11-05', satellites: 1, outcome: 'Success' },
  { vehicle: 'PSLV-C37', payload: 'Cartosat-2 series and 103 others', launchDate: '2017-02-15', satellites: 104, outcome: 'Success' },
  { vehicle: 'PSLV-C57', payload: 'Aditya-L1', launchDate: '2023-09-02', satellites: 1, outcome: 'Success' },
  { vehicle: 'PSLV-C59', payload: 'Proba-3', launchDate: '2024-12-05', satellites: 2, outcome: 'Success' },
]

/** Missions whose vehicle or payload contains the query, in the chosen order. */
export function selectMissions(query: string, sort: MissionSort): Mission[] {
  const term = query.trim()

  return missions
    .sort((a, b) =>
      sort === 'satellites'
        ? b.satellites - a.satellites
        : a.launchDate.localeCompare(b.launchDate),
    )
    .filter((mission) =>
      `${mission.vehicle} ${mission.payload}`.toLowerCase().includes(term),
    )
}

export function formatLaunchDate(launchDate: string): string {
  return new Date(launchDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
