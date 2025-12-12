<script setup lang="ts">
defineProps<{
  modelValue: any
  label?: string
  required?: boolean
  disabled?: boolean
  error?: string | null
}>()

const emit = defineEmits<{ (e: 'update:modelValue', v: any): void }>()
</script>

<template>
  <div style="margin-bottom: 12px;">
    <label style="display:flex; align-items:center; gap:10px; font-weight:600;">
      <input
          type="checkbox"
          :checked="!!modelValue"
          :disabled="disabled"
          @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />
      <span>
        {{ label }} <span v-if="required">*</span>
      </span>
    </label>

    <div v-if="error" style="color:#b00020; margin-top:6px;">{{ error }}</div>
  </div>
</template>
