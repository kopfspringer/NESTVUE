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
    <label style="display:block; margin-bottom:6px; font-weight:600;">
      {{ label }} <span v-if="required">*</span>
    </label>

    <input
        type="text"
        :value="modelValue ?? ''"
        :disabled="disabled"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        style="width:100%; padding:10px; border:1px solid #ddd; border-radius:10px;"
    />

    <div v-if="error" style="color:#b00020; margin-top:6px;">{{ error }}</div>
  </div>
</template>
