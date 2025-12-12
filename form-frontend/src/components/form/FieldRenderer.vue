<script setup lang="ts">
import { computed } from 'vue'
import type { Field } from '@/lib/types'
import { evalExpr } from '@/lib/expr'

import TextField from './fields/TextField.vue'
import TextAreaField from './fields/TextAreaField.vue'
import SelectField from './fields/SelectField.vue'
import CheckboxField from './fields/CheckboxField.vue'
import DateField from './fields/DateField.vue'

const props = defineProps<{
  field: Field
  model: Record<string, any>
  ctx: Record<string, any>
  errors?: Record<string, string>
}>()

const visible = computed(() => evalExpr(props.field.visibleIf, props.ctx))

// Lucom: editable/enabled -> oft “true/false”. Wir interpretieren readOnlyIf als “wenn expr true => readonly”.
// Falls deine Konvertierung anders ist, hier anpassen.
const readOnly = computed(() => !evalExpr(props.field.readOnlyIf, props.ctx) ? false : true)

const errorMsg = computed(() => props.errors?.[props.field.name] ?? null)

const label = computed(() => props.field.label ?? props.field.name)
</script>

<template>
  <div v-show="visible">
    <TextField
        v-if="field.type === 'string'"
        v-model="model[field.name]"
        :label="label"
        :required="!!field.required"
        :disabled="readOnly"
        :error="errorMsg"
    />

    <TextAreaField
        v-else-if="field.type === 'textarea'"
        v-model="model[field.name]"
        :label="label"
        :required="!!field.required"
        :disabled="readOnly"
        :error="errorMsg"
    />

    <SelectField
        v-else-if="field.type === 'select'"
        v-model="model[field.name]"
        :label="label"
        :required="!!field.required"
        :disabled="readOnly"
        :options="field.options"
        :lookup="field.lookup"
        :error="errorMsg"
    />

    <CheckboxField
        v-else-if="field.type === 'checkbox'"
        v-model="model[field.name]"
        :label="label"
        :required="!!field.required"
        :disabled="readOnly"
        :error="errorMsg"
    />

    <DateField
        v-else-if="field.type === 'date'"
        v-model="model[field.name]"
        :label="label"
        :required="!!field.required"
        :disabled="readOnly"
        :error="errorMsg"
    />

    <div v-else style="color:#b00020; margin-bottom: 12px;">
      Unbekannter Feldtyp: {{ field.type }} ({{ field.name }})
    </div>
  </div>
</template>
