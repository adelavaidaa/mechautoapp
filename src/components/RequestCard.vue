<script setup>
import StatusBadge from "./StatusBadge.vue";
defineProps({ request: Object });
</script>

<template>
  <article class="panel flex flex-wrap items-center justify-between gap-4">
    <div class="min-w-0 flex-1 basis-64 wrap-anywhere">
      <p class="text-sm font-semibold text-teal-800">{{ request.date.split("-").reverse().join(".") }} · {{ request.slot }}</p>
      <h2 class="mt-1 text-lg font-bold">{{ request.service }}</h2>
      <p>{{ request.car.model }} · {{ request.car.plate }}</p>
      <p v-if="request.mechanic" class="text-sm text-slate-600">Mecanic · {{ request.mechanic }}</p>
      <details class="mt-2 text-sm text-slate-700">
        <summary class="cursor-pointer font-medium">Detalii</summary>
        <p>{{ request.symptoms }}</p>
        <p v-if="request.mileage">{{ request.mileage }} km</p>
        <p v-if="request.notes">{{ request.notes }}</p>
      </details>
    </div>
    <StatusBadge :status="request.status" />
    <slot />
  </article>
</template>
