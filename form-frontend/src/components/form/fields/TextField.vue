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
  <div class="f-field">
    <label class="f-label">
      {{ label }} <span v-if="required" class="f-required">*</span>
    </label>

    <input
        class="f-input"
        type="text"
        :value="modelValue ?? ''"
        :disabled="disabled"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />

    <div v-if="error" class="f-error">{{ error }}</div>
  </div>
</template>

