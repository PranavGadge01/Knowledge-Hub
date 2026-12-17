import type { Assessment } from './types'

const assessments = import.meta.glob<Assessment>('./**/assessment.ts')
export async function loadAssessment(folder: string) {
  const load = assessments[`./${folder}/assessment.ts`]
  return load ? load() : null
}
