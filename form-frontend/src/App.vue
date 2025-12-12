<script setup lang="ts">
import { onMounted, ref } from 'vue'
import FormStepper from './components/FormStepper.vue'

const schema = ref<any | null>(null)

onMounted(async () => {
  const res = await fetch('/api/forms/by-key/request_process')
  schema.value = await res.json()
})
</script>

<template>
  <div>
    <div v-if="!schema">Lade Formular…</div>
    <FormStepper
        v-else
        :schema="schema.schema"
        formKey="request_process"
    />
  </div>
</template>
