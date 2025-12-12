<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import type { FormSchema, Step, Field } from '@/lib/types'
import { evalExpr } from '@/lib/expr'
import StepView from './StepView.vue'

const props = defineProps<{
  schema: FormSchema
  formKey: string
}>()

const stepIndex = ref(0)
const model = reactive<Record<string, any>>({})
const errors = reactive<Record<string, string>>({})

const steps = computed<Step[]>(() => props.schema?.steps ?? [])
const currentStep = computed(() => steps.value[stepIndex.value])

const ctx = computed(() => ({
  data: model,
  status: { value: 'NEW' }, // später aus Backend / Workflow
  prox: {
    requestForm: {
      attachmentsVisible: () => true,
    },
  },
}))

function isEmpty(v: any) {
  return v === undefined || v === null || v === ''
}

function clearErrors() {
  for (const k of Object.keys(errors)) delete errors[k]
}

function validateStep(step: Step): boolean {
  clearErrors()

  const visibleFields = (step.fields ?? []).filter((f) => evalExpr(f.visibleIf, ctx.value))
  let ok = true

  for (const f of visibleFields) {
    if (f.required && isEmpty(model[f.name])) {
      errors[f.name] = 'Pflichtfeld'
      ok = false
    }
  }
  return ok
}

function prev() {
  if (stepIndex.value > 0) stepIndex.value--
}

function next() {
  if (!validateStep(currentStep.value)) return
  if (stepIndex.value < steps.value.length - 1) stepIndex.value++
}

async function submit() {
  if (!validateStep(currentStep.value)) return

  const res = await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ formKey: props.formKey, data: model }),
  })

  if (!res.ok) {
    alert(await res.text())
    return
  }

  alert('Gesendet ✅')
}
</script>

<template>
  <div style="max-width: 860px; margin: 0 auto; font-family: system-ui;">
    <div v-if="steps.length === 0">Keine Steps im Schema gefunden.</div>

    <template v-else>
      <!-- Stepper Header -->
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
        <div
            v-for="(s, i) in steps"
            :key="s.key"
            :style="{
            padding:'8px 12px',
            border:'1px solid #ddd',
            borderRadius:'10px',
            fontWeight: i===stepIndex ? '700' : '400',
            opacity: i===stepIndex ? 1 : 0.75
          }"
        >
          {{ i + 1 }}. {{ s.title }}
        </div>
      </div>

      <StepView :step="currentStep" :model="model" :ctx="ctx" :errors="errors" />

      <!-- Actions -->
      <div style="display:flex; gap:8px; margin-top:16px;">
        <button v-if="stepIndex > 0" @click="prev">Zurück</button>
        <button v-if="stepIndex < steps.length - 1" @click="next">Weiter</button>
        <button v-else @click="submit">Absenden</button>
      </div>
    </template>
  </div>
</template>
