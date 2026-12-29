import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServerFn } from '@tanstack/react-start'

import type { Plan } from '#/data/planner'

/** Loads one of the example payloads from content/plans. */
export const getPlan = createServerFn({ method: 'GET' })
  .validator((input: { id: string }) => ({ id: String(input.id) }))
  .handler(async ({ data }): Promise<Plan> => {
    const file = join(process.cwd(), 'content/plans', `${data.id}.json`)
    return JSON.parse(await readFile(file, 'utf8'))
  })
