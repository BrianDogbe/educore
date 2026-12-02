import type { InstitutionCategory } from "@/config/institution-types"

import { buildDataset } from "./build"
import type { Dataset } from "./types"

export * from "./types"
export { SAMPLE_TODAY, attendanceMark, invoiceStatus, scoresFor } from "./build"

const cache = new Map<InstitutionCategory, Dataset>()

/** Sample dataset for one institution category (built once, then cached). */
export function getSampleDataset(category: InstitutionCategory): Dataset {
  let dataset = cache.get(category)
  if (!dataset) {
    dataset = buildDataset(category)
    cache.set(category, dataset)
  }
  return dataset
}
