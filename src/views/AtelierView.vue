<script setup>
import { computed, ref } from "vue";
import { localDate } from "../demo.js";
import PageTitle from "../components/PageTitle.vue";
import RequestCard from "../components/RequestCard.vue";
import EmptyState from "../components/EmptyState.vue";

const props = defineProps({ requests: Array });
defineEmits(["advance"]);
const day = ref(localDate());
const search = ref("");
const status = ref("");
const filtered = computed(() => props.requests.filter(item =>
  (!day.value || item.date === day.value) &&
  (!status.value || item.status === status.value) &&
  [item.car.model, item.car.plate, item.service].join(" ").toLowerCase().includes(search.value.toLowerCase())
).sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot)));
</script>

<template>
  <PageTitle title="Programările atelierului">
    <button class="font-semibold text-teal-800" @click="day = ''">Toate datele</button>
  </PageTitle>
  <div class="mb-6 grid gap-4 sm:grid-cols-3">
    <label>Ziua<input v-model="day" type="date" class="field" /></label>
    <label>Caută<input v-model.trim="search" class="field" type="search" placeholder="Mașină, număr sau serviciu" /></label>
    <label>Status
      <select v-model="status" class="field">
        <option value="">Toate statusurile</option>
        <option>De preluat</option><option>În lucru</option><option>Finalizată</option>
      </select>
    </label>
  </div>
  <div class="space-y-3">
    <RequestCard v-for="item in filtered" :key="item.id" :request="item">
      <button v-if="item.status !== 'Finalizată'" class="primary" @click="$emit('advance', item)">
        {{ item.status === "De preluat" ? "Preia programarea" : "Finalizează" }}
      </button>
    </RequestCard>
    <EmptyState v-if="!filtered.length" message="Nu există cereri pentru filtrele alese." />
  </div>
</template>
