import { useEffect, useState } from 'react'

import { emptyPlan } from '#/data/planner'
import type { Plan } from '#/data/planner'

const STORAGE_KEY = 'pslv-plan-v1'

function readSavedPlan(): Plan {
  if (typeof window === 'undefined') return emptyPlan
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : emptyPlan
  } catch {
    return emptyPlan
  }
}

/** Plan state that survives a reload. */
export function useSavedPlan() {
  const [plan, setPlan] = useState<Plan>(readSavedPlan)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan))
    } catch {
      // Storage can be full or blocked. The planner still works without it.
    }
  }, [plan])

  return [plan, setPlan] as const
}
