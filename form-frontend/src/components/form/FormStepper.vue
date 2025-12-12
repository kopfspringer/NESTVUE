<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import StepView from './StepView.vue'
import { evalExpr } from '@/lib/expr'

const props = defineProps<{ schema: any; formKey: string }>()

const stepIndex = ref(0)
const model = reactive<Record<string, any>>({})
const errors = reactive<Record<string, string>>({})

const steps = computed(() => props.schema.steps)
const currentStep = computed(() => steps.value[stepIndex.value])

const ctx = computed(() => ({
  data: model,
  status: { value: 'NEW' },
}))

function validateStep(step: any) {
  Object.keys(errors).forEach(k => delete errors[k])

  let ok = true
  for (const f of step.fields) {
    if (f.required && evalExpr(f.visibleIf, ctx.value)) {
      if (!model[f.name]) {
        errors[f.name] = 'Pflichtfeld'
        ok = false
      }
    }
  }
  return ok
}

async function submit() {
  if (!validateStep(currentStep.value)) return

  await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ formKey: props.formKey, data: model }),
  })

  alert('Gesendet ✅')
}
</script>

<template>
  <div>
    <div class="stepper">
      <div
          v-for="(s, i) in steps"
          :key="s.key"
          class="step"
          :class="{ 'is-active': i === stepIndex }"
      >
        {{ i + 1 }}. {{ s.title }}
      </div>
    </div>

    <StepView
        :step="currentStep"
        :model="model"
        :ctx="ctx"
        :errors="errors"
    />

    <div class="form-actions">
      <button class="btn" v-if="stepIndex > 0" @click="stepIndex--">Zurück</button>
      <button class="btn btn-primary" v-if="stepIndex < steps.length - 1" @click="validateStep(currentStep) && stepIndex++">Weiter</button>
      <button class="btn btn-primary" v-else @click="submit">Absenden</button>
    </div>
  </div>
</template>
