<script setup>
import { ref } from "vue";
import PageTitle from "../components/PageTitle.vue";

const props = defineProps({ cars: Array });
const emit = defineEmits(["add"]);
const make = ref("");
const model = ref("");
const plate = ref("");
const year = ref("");
const error = ref("");

function add() {
  const number = plate.value.toUpperCase().replace(/\s+/g, " ");
  if (!make.value || !model.value || !number) {
    error.value = "Completează marca, modelul și numărul.";
    return;
  }
  if (props.cars.some(car => car.plate.replaceAll(" ", "") === number.replaceAll(" ", ""))) {
    error.value = "Mașina este deja în garaj.";
    return;
  }
  emit("add", { plate: number, model: make.value + " " + model.value, year: year.value });
  make.value = model.value = plate.value = year.value = error.value = "";
}
</script>

<template>
  <PageTitle title="Garaj" />
  <div class="grid items-start gap-5 md:grid-cols-2">
    <form class="panel space-y-4" @submit.prevent="add">
      <h2 class="text-xl font-semibold">Adaugă o mașină</h2>
      <p class="text-sm text-slate-600">Folosește date fictive.</p>
      <label class="block">Număr de înmatriculare<input v-model.trim="plate" class="field" required maxlength="12" /></label>
      <label class="block">Marcă<input v-model.trim="make" class="field" required maxlength="24" /></label>
      <label class="block">Model<input v-model.trim="model" class="field" required maxlength="24" /></label>
      <label class="block">An fabricație<input v-model.number="year" type="number" min="1900" :max="new Date().getFullYear()" class="field" required /></label>
      <p v-if="error" role="alert" class="text-red-700">{{ error }}</p>
      <button class="primary">Salvează mașina</button>
    </form>
    <ul class="min-w-0 space-y-3" aria-live="polite">
      <li v-for="car in cars" :key="car.plate" class="panel wrap-anywhere">
        <i class="bi bi-car-front mr-2 text-teal-700" aria-hidden="true"></i>
        <strong>{{ car.model }}</strong> · {{ car.year }}
        <p class="mt-2">{{ car.plate }}</p>
      </li>
    </ul>
  </div>
</template>
