<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Lookup } from '@/lib/types'
import { getDatasetOptions } from '@/lib/lookups'

const props = defineProps<{
  modelValue: any
  label?: string
  required?: boolean
  disabled?: boolean
  error?: string | null
  options?: Array<{ value: any; label: string }>
  lookup?: Lookup
}>()

const emit = defineEmits<{ (e: 'update:modelValue', v: any): void }>()

const loading = ref(false)
const loadedOptions = ref<Array<{ value: any; label: string }>>([])

const mergedOptions = computed(() => {
  const a = props.options ?? []
  const b = loadedOptions.value
  return a.length ? a : b
})

async function loadIfNeeded() {
  if (!props.lookup) return
  if (props.lookup.kind !== 'dataset') return
  if (loadedOptions.value.length) return

  loading.value = true
  try {
    loadedOptions.value = await getDatasetOptions(props.lookup.name)
  } finally {
    loading.value = false
  }
}

// Optional: prefetch on mount
onMounted(() => {
  // loadIfNeeded()
})
</script>

<template>
  <div style="margin-bottom: 12px;">
    <label style="display:block; margin-bottom:6px; font-weight:600;">
      {{ label }} <span v-if="required">*</span>
    </label>

    <select
        :value="modelValue ?? ''"
        :disabled="disabled"
        @focus="loadIfNeeded"
        @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
        style="width:100%; padding:10px; border:1px solid #ddd; border-radius:10px;"
    >
      <option value="" disabled>
        {{ loading ? 'Lade…' : 'Bitte wählen…' }}
      </option>
      <option v-for="o in mergedOptions" :key="String(o.value)" :value="o.value">
        {{ o.label }}
      </option>
    </select>

    <div v-if="error" style="color:#b00020; margin-top:6px;">{{ error }}</div>
  </div>
</template>
