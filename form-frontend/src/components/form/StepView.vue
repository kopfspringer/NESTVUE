<script setup lang="ts">
import type { Step } from '@/lib/types'
import FieldRenderer from './FieldRenderer.vue'

defineProps<{
  step: Step
  model: Record<string, any>
  ctx: Record<string, any>
  errors?: Record<string, string>
}>()
</script>

<template>
  <div>
    <h2 style="margin: 0 0 12px;">{{ step.title }}</h2>

    <FieldRenderer
        v-for="f in step.fields"
        :key="f.name"
        :field="f"
        :model="model"
        :ctx="ctx"
        :errors="errors"
    />
  </div>
</template>
