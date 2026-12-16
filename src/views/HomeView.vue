<script setup>
import { computed, ref } from "vue";
import CarSelect from "../components/CarSelect.vue";
import PageTitle from "../components/PageTitle.vue";
import RequestCard from "../components/RequestCard.vue";
import EmptyState from "../components/EmptyState.vue";

const props = defineProps({ cars: Array, requests: Array });
defineEmits(["book"]);
const plate = ref("");
const history = ref(false);
const filtered = computed(() => props.requests
  .filter(item => (!plate.value || item.car.plate === plate.value) && (item.status === "Finalizată") === history.value)
  .sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot) * (history.value ? -1 : 1)));
</script>

<template>
  <PageTitle title="Programările mele">
    <button class="primary" @click="$emit('book')">+ Programare nouă</button>
  </PageTitle>
  <section v-if="!history && filtered.length" class="mb-6 rounded-2xl bg-teal-100 p-6 text-teal-950">
    <p class="font-medium text-teal-800">Următoarea vizită</p>
    <h2 class="my-2 text-xl font-semibold">{{ filtered[0].service }} · {{ filtered[0].car.model }}</h2>
    <p>{{ filtered[0].date.split("-").reverse().join(".") }} · {{ filtered[0].slot }}</p>
  </section>
  <div class="mb-5 flex flex-wrap items-end justify-between gap-4">
    <div class="flex gap-6">
      <button v-for="tab in ['Active', 'Istoric']" :key="tab" :aria-pressed="history === (tab === 'Istoric')"
        class="border-b-2 border-transparent py-3 aria-pressed:border-teal-700 aria-pressed:text-teal-800"
        @click="history = tab === 'Istoric'">{{ tab }}</button>
    </div>
    <CarSelect v-model="plate" :cars="cars" all />
  </div>
  <div class="space-y-3">
    <RequestCard v-for="item in filtered" :key="item.id" :request="item" />
    <EmptyState v-if="!filtered.length" message="Nu există programări pentru această selecție." />
  </div>
</template>
