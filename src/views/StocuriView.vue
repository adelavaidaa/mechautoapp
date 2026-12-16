<script setup>
import { computed, ref } from "vue";
import PageTitle from "../components/PageTitle.vue";
import StatusBadge from "../components/StatusBadge.vue";
import EmptyState from "../components/EmptyState.vue";

const parts = ref([
  { name: "Filtru de aer", code: "FA-204", shelf: "A-03", count: 0, min: 4 },
  { name: "Bujie", code: "BJ-118", shelf: "C-02", count: 2, min: 8 },
  { name: "Filtru de ulei", code: "FU-051", shelf: "A-01", count: 3, min: 5 },
  { name: "Disc de frână", code: "DF-320", shelf: "B-04", count: 8, min: 4 },
  { name: "Filtru de habitaclu", code: "FH-012", shelf: "A-05", count: 12, min: 4 },
  { name: "Curea de accesorii", code: "CA-105", shelf: "D-01", count: 6, min: 2 },
]);
const status = ref("");
const search = ref("");
const levels = ["Stoc epuizat", "Stoc redus", "În stoc"];
function level(part) {
  return levels[part.count === 0 ? 0 : part.count < part.min ? 1 : 2];
}
const filtered = computed(() => parts.value.filter(part =>
  (!status.value || level(part) === status.value) &&
  (part.name + " " + part.code).toLowerCase().includes(search.value.toLowerCase())
));
</script>

<template>
  <PageTitle title="Stoc de piese" />
  <div class="mb-6 grid gap-4 sm:grid-cols-2">
    <label>Caută piesa<input v-model.trim="search" type="search" placeholder="Denumire sau cod" class="field" /></label>
    <label>Disponibilitate
      <select v-model="status" class="field">
        <option value="">Toate stocurile</option>
        <option v-for="name in levels" :key="name">{{ name }}</option>
      </select>
    </label>
  </div>
  <ul class="space-y-3">
    <li v-for="part in filtered" :key="part.code" class="panel grid items-center gap-3 md:grid-cols-4">
      <div><strong>{{ part.name }}</strong><p class="text-sm text-slate-600">{{ part.code }}</p></div>
      <p>Raft {{ part.shelf }}</p>
      <p>{{ part.count }} buc. · Minim {{ part.min }}</p>
      <StatusBadge class="justify-self-start" :status="level(part)" />
    </li>
  </ul>
  <EmptyState v-if="!filtered.length" message="Nu am găsit piese pentru filtrele alese." />
</template>
