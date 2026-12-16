<script setup>
defineProps({ status: String });
const colors = {
  "De preluat": "bg-amber-100 text-amber-900",
  "În lucru": "bg-blue-100 text-blue-900",
  "Stoc redus": "bg-amber-100 text-amber-900",
  "Stoc epuizat": "bg-rose-100 text-rose-900",
};
</script>

<template>
  <span class="inline-block rounded-full px-3 py-1 text-sm font-medium"
    :class="colors[status] || 'bg-teal-100 text-teal-900'">{{ status }}</span>
</template>
