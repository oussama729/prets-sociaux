<template>
  <div class="flex flex-wrap gap-3 mb-6">
    <button
      v-for="tab in tabs"
      :key="tab"
      @click="$emit('update:modelValue', tab)"
      class="btn btn-sm md:btn-md normal-case"
      :class="modelValue === tab
        ? 'btn-primary'
        : 'btn-outline btn-neutral'"
    >
      {{ tab }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: String
})

defineEmits(["update:modelValue"])

const tabs = [
  "Liste des demandes",
  "Suivi des remboursements",
  "En cours de traitement",
  "Accordées",
  "Refusées"
]
</script>
