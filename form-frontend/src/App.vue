<script setup lang="ts">
import { onMounted, ref } from 'vue'
import FormStepper from './components/form/FormStepper.vue'

const formKey = 'request_proposal'
const form = ref<any | null>(null)
const error = ref<string | null>(null)

onMounted(async () => {
  const res = await fetch(`/api/forms/by-key/${formKey}`)
  if (!res.ok) {
    error.value = await res.text()
    return
  }
  form.value = await res.json()
})
</script>

<template>
  <div class="form-container">
    <div v-if="error">{{ error }}</div>
    <div v-else-if="!form">Lade Formular…</div>
    <FormStepper v-else :schema="form.schema" :formKey="formKey" />
  </div>
</template>
