<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

const props = defineProps<{ schema: any; formKey: string }>()

const stepIndex = ref(0)
const formData = reactive<Record<string, any>>({})

const currentStep = computed(() => props.schema.steps[stepIndex.value])

function isStepValid(step: any) {
  return (step.fields ?? []).every((f: any) => {
    if (!f.required) return true
    const v = formData[f.name]
    return !(v === undefined || v === null || v === '')
  })
}

function next() {
  if (!isStepValid(currentStep.value)) return alert('Bitte Pflichtfelder ausfüllen.')
  stepIndex.value++
}

function prev() {
  stepIndex.value--
}

async function submit() {
  if (!isStepValid(currentStep.value)) return alert('Bitte Pflichtfelder ausfüllen.')

  const res = await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ formKey: props.formKey, data: formData }),
  })

  if (!res.ok) {
    const msg = await res.text()
    alert(msg)
    return
  }

  alert('Gesendet ✅')
}
</script>

<template>
  <div style="max-width: 720px; margin: 24px auto; font-family: system-ui;">
    <div style="display:flex; gap:8px; margin-bottom:16px;">
      <div
          v-for="(s, i) in schema.steps"
          :key="s.key"
          :style="{
          padding:'8px 12px',
          border:'1px solid #ddd',
          borderRadius:'8px',
          fontWeight: i===stepIndex ? '700' : '400'
        }"
      >
        {{ i+1 }}. {{ s.title }}
      </div>
    </div>

    <h2 style="margin: 0 0 12px;">{{ currentStep.title }}</h2>

    <div v-for="f in currentStep.fields" :key="f.name" style="margin-bottom: 12px;">
      <label style="display:block; margin-bottom:6px; font-weight:600;">
        {{ f.label }} <span v-if="f.required">*</span>
      </label>

      <input
          v-if="f.type === 'string'"
          v-model="formData[f.name]"
          type="text"
          style="width:100%; padding:10px; border:1px solid #ddd; border-radius:8px;"
      />

      <textarea
          v-else-if="f.type === 'textarea'"
          v-model="formData[f.name]"
          rows="5"
          style="width:100%; padding:10px; border:1px solid #ddd; border-radius:8px;"
      />

      <select
          v-else-if="f.type === 'select'"
          v-model="formData[f.name]"
          style="width:100%; padding:10px; border:1px solid #ddd; border-radius:8px;"
      >
        <option value="" disabled>Bitte wählen…</option>
        <option v-for="o in f.options" :key="o.value" :value="o.value">
          {{ o.label }}
        </option>
      </select>

      <input
          v-else-if="f.type === 'checkbox'"
          v-model="formData[f.name]"
          type="checkbox"
      />
    </div>

    <div style="display:flex; gap:8px; margin-top:16px;">
      <button v-if="stepIndex > 0" @click="prev">Zurück</button>
      <button v-if="stepIndex < schema.steps.length - 1" @click="next">Weiter</button>
      <button v-else @click="submit">Absenden</button>
    </div>
  </div>
</template>
