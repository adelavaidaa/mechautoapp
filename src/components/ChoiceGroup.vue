<script setup>
defineProps({ title: String, options: Array });
const selected = defineModel();
</script>

<template>
  <fieldset>
    <legend class="mb-2 font-medium">{{ title }}</legend>
    <div class="grid grid-cols-2 gap-2">
      <button v-for="item in options" :key="item" type="button" :aria-pressed="selected === item"
        class="rounded-lg border border-slate-300 p-3 text-sm aria-pressed:border-teal-700 aria-pressed:bg-teal-50 aria-pressed:text-teal-900"
        @click="selected = item">{{ item }}</button>
    </div>
  </fieldset>
</template>
