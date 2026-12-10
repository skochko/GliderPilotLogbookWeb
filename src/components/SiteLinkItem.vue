<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { SiteLink } from '@/lib/siteLinks'

defineProps<{ link: SiteLink }>()
</script>

<template>
  <RouterLink v-if="link.to" :to="link.to"><slot>{{ link.label }}</slot></RouterLink>
  <a v-else :href="link.href" target="_blank" rel="noopener noreferrer"><slot>{{ link.label }}</slot></a>
</template>
