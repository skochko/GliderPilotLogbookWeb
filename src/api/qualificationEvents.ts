import { apiJson } from './client'
import type {
  LegalityGuidance,
  QualificationEvent,
  QualificationEventTypeOption,
} from '@/types/qualificationEvents'

export interface QualificationEventsResponse {
  events: QualificationEvent[]
  event_types: string[]
  event_type_options?: QualificationEventTypeOption[]
  guidance?: LegalityGuidance | null
}

export function getQualificationEvents(): Promise<QualificationEventsResponse> {
  return apiJson<QualificationEventsResponse>('/summary/qualification-events')
}

export function updateQualificationEvents(
  events: QualificationEvent[],
): Promise<QualificationEventsResponse> {
  return apiJson<QualificationEventsResponse>('/summary/qualification-events', {
    method: 'PUT',
    body: JSON.stringify({ events }),
  })
}
