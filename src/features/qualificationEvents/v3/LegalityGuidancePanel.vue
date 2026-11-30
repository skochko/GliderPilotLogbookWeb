<script setup lang="ts">
import { computed } from 'vue'
import type { DeepReadonly } from 'vue'
import type { LegalityGuidance, LegalityGuidanceItem } from '@/types/qualificationEvents'

const props = defineProps<{
  guidance: DeepReadonly<LegalityGuidance>
  canAdd: boolean
}>()

const emit = defineEmits<{
  add: [eventType: string]
}>()

const items = computed(() => props.guidance.items)
const heading = computed(() =>
  props.guidance.privilege
    ? `What you need to stay legal as ${props.guidance.privilege}`
    : 'What you need to stay legal',
)

function dotClass(item: DeepReadonly<LegalityGuidanceItem>): string {
  return item.state === 'expiring' ? 'bg-amber-500' : 'bg-red-500'
}

function actionLabel(item: DeepReadonly<LegalityGuidanceItem>): string {
  return (item.event_types?.length ?? 0) > 1 ? 'Add one of these:' : 'Add:'
}
</script>

<template>
  <section
    v-if="items.length"
    class="rounded-lg border border-amber-200 bg-amber-50/60 shadow-sm"
    aria-labelledby="legality-guidance-heading"
  >
    <div class="border-b border-amber-200 px-4 py-3 md:px-5">
      <h2 id="legality-guidance-heading" class="font-semibold text-slate-900">{{ heading }}</h2>
      <p class="mt-0.5 text-sm text-slate-600">
        These records are missing or out of date. Your status updates as soon as you save.
      </p>
    </div>
    <ul class="divide-y divide-amber-100">
      <li
        v-for="item in items"
        :key="item.id"
        class="flex gap-3 px-4 py-3 md:px-5"
        data-testid="legality-guidance-item"
      >
        <span
          class="mt-1.5 h-2.5 w-2.5 flex-none rounded-full"
          :class="dotClass(item)"
          aria-hidden="true"
        />
        <div class="min-w-0 flex-1">
          <p class="font-medium text-slate-900">
            {{ item.title }}
            <span v-if="item.group" class="font-normal text-slate-500">· {{ item.group }}</span>
          </p>
          <p class="text-sm text-slate-700">{{ item.detail }}</p>
          <div
            v-if="item.event_types?.length"
            class="mt-2 flex flex-wrap items-center gap-2 text-sm"
          >
            <span class="text-slate-600">{{ actionLabel(item) }}</span>
            <template v-if="canAdd">
              <button
                v-for="eventType in item.event_types"
                :key="eventType"
                type="button"
                class="inline-flex min-h-9 items-center rounded-md border border-sky-700 bg-white px-3 font-medium text-sky-800 transition hover:bg-sky-50"
                @click="emit('add', eventType)"
              >
                + {{ eventType }}
              </button>
            </template>
            <template v-else>
              <span
                v-for="eventType in item.event_types"
                :key="eventType"
                class="rounded-md bg-white px-2 py-0.5 font-medium text-slate-800 ring-1 ring-slate-200"
              >
                {{ eventType }}
              </span>
            </template>
          </div>
        </div>
      </li>
    </ul>
  </section>
  <p
    v-else
    class="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
    data-testid="legality-guidance-ok"
  >
    No missing records{{ guidance.privilege ? ` for ${guidance.privilege}` : '' }}.
  </p>
</template>
