import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import LegalityGuidancePanel from '@/features/qualificationEvents/v3/LegalityGuidancePanel.vue'
import type { LegalityGuidance } from '@/types/qualificationEvents'

const guidance: LegalityGuidance = {
  privilege: 'BI(S)',
  items: [
    {
      id: 'refresher',
      title: 'Demonstration or refresher',
      state: 'missing',
      detail: 'Nothing recorded yet.',
      event_types: ['BI Refresher', 'BI demonstration'],
      group: '',
    },
    {
      id: 'training_flights',
      title: 'Training flights with an FI(S)',
      state: 'not_met',
      detail: '1 of 2 in the last 24 months.',
      event_types: ['Training flight FI(s)'],
      group: '',
    },
    {
      id: 'activity',
      title: 'Flying activity',
      state: 'not_met',
      detail: 'Activity requirements are not met.',
      event_types: [],
      group: '',
    },
  ],
}

describe('LegalityGuidancePanel', () => {
  it('lists each missing record with what it needs', () => {
    const wrapper = mount(LegalityGuidancePanel, { props: { guidance, canAdd: true } })

    expect(wrapper.text()).toContain('What you need to stay legal as BI(S)')
    const items = wrapper.findAll('[data-testid="legality-guidance-item"]')
    expect(items).toHaveLength(3)
    expect(items[0]!.text()).toContain('Add one of these:')
    expect(items[1]!.text()).toContain('1 of 2 in the last 24 months.')
    expect(items[2]!.find('button').exists()).toBe(false)
  })

  it('emits the event type to pre-fill a new event', async () => {
    const wrapper = mount(LegalityGuidancePanel, { props: { guidance, canAdd: true } })

    const button = wrapper
      .findAll('button')
      .find((item) => item.text().includes('BI demonstration'))
    await button!.trigger('click')

    expect(wrapper.emitted('add')).toEqual([['BI demonstration']])
  })

  it('shows the event types without buttons in demo mode', () => {
    const wrapper = mount(LegalityGuidancePanel, { props: { guidance, canAdd: false } })

    expect(wrapper.findAll('button')).toHaveLength(0)
    expect(wrapper.text()).toContain('Training flight FI(s)')
  })

  it('confirms when nothing is missing', () => {
    const wrapper = mount(LegalityGuidancePanel, {
      props: { guidance: { privilege: 'BI(S)', items: [] }, canAdd: true },
    })

    expect(wrapper.find('[data-testid="legality-guidance-ok"]').text()).toBe(
      'No missing records for BI(S).',
    )
  })
})
