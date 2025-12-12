<script setup lang="ts">
import { onMounted, ref } from 'vue'
import FormStepper from './components/form/FormStepper.vue'

const formKey = 'request_proposal'
const form = ref<any | null>(null)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    const res = await fetch(`/api/forms/by-key/${encodeURIComponent(formKey)}`)
    if (!res.ok) {
      error.value = await res.text()
      return
    }
    form.value = await res.json()
  } catch (e: any) {
    error.value = e?.message ?? String(e)
  }
})
</script>

<template>
  <div style="padding:16px;">
    <div v-if="error" style="color:#b00020;">Fehler: {{ error }}</div>
    <div v-else-if="!form">Lade Formular…</div>
    <div v-else>
      <h1 style="margin: 0 0 12px;">{{ form.title }}</h1>
      <FormStepper :schema="form.schema" :formKey="formKey" />
    </div>
  </div>
</template>
