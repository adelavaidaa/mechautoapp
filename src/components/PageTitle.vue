<script setup>
defineProps({ title: String });
</script>

<template>
  <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
    <h1>{{ title }}</h1>
    <slot />
  </div>
</template>
