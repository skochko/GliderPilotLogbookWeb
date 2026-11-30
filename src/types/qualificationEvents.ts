export const DEFAULT_QUALIFICATION_EVENT_TYPES = [
  'First Solo',
  'Other training endorsement',
  'Proficiency check',
  'Training flight with an FI(s)',
  'BI demonstration',
  'BI Refresher',
  'FI Refresher',
  'FI demonstration (9 Year)',
] as const

export interface QualificationEvent {
  id?: number
  date: string
  place: string
  event_type: string
  date_completed: string
  remarks: string
}

export interface QualificationEventTypeOption {
  event_type: string
  explanation: string
}

export type LegalityGuidanceState = 'missing' | 'expired' | 'expiring' | 'not_met'

export interface LegalityGuidanceItem {
  id: string
  title: string
  state: LegalityGuidanceState
  detail: string
  /** Event types that fix this item, spelled as in the logbook dropdown. */
  event_types?: string[]
  /** Qualification the item belongs to, when it is not the instructor rating. */
  group?: string
}

export interface LegalityGuidance {
  privilege: string
  items: LegalityGuidanceItem[]
}
