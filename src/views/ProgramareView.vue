<script setup>
import { ref } from "vue";
import { localDate } from "../demo.js";
import CarSelect from "../components/CarSelect.vue";
import ChoiceGroup from "../components/ChoiceGroup.vue";
import PageTitle from "../components/PageTitle.vue";

const props = defineProps({ cars: Array, requests: Array });
const emit = defineEmits(["submit-request", "cancel"]);
const plate = ref(props.cars[0].plate);
const service = ref("");
const symptoms = ref("");
const mileage = ref("");
const date = ref(localDate(1));
const slot = ref("");
const notes = ref("");
const error = ref("");
const services = ["Diagnoză", "Revizie", "Schimb ulei", "Frâne", "Anvelope", "Alt serviciu"];
const slots = ["09:00 – 10:00", "11:00 – 12:00", "13:00 – 14:00", "14:30 – 15:30"];

function submit() {
  if (!service.value || !symptoms.value || !slot.value || date.value < localDate()) {
    error.value = "Alege serviciul, o dată validă și ora, apoi descrie simptomele.";
    return;
  }
  if (props.requests.some(item => item.date === date.value && item.slot === slot.value && item.status !== "Finalizată")) {
    error.value = "Intervalul este ocupat. Alege altă oră sau dată.";
    return;
  }
  emit("submit-request", {
    car: props.cars.find(car => car.plate === plate.value),
    service: service.value, symptoms: symptoms.value, mileage: mileage.value,
    date: date.value, slot: slot.value, notes: notes.value,
  });
}
</script>

<template>
  <PageTitle title="Programare nouă" />
  <form class="grid gap-5 md:grid-cols-2" @submit.prevent="submit">
    <section class="panel min-w-0 space-y-5">
      <CarSelect v-model="plate" :cars="cars" />
      <ChoiceGroup v-model="service" title="Ce serviciu dorești?" :options="services" />
      <label class="block">Ce simptome ai observat?
        <textarea v-model.trim="symptoms" class="field" rows="3" maxlength="500"></textarea>
      </label>
      <label class="block">Kilometraj (opțional)
        <input v-model.number="mileage" type="number" min="0" class="field" />
      </label>
    </section>
    <section class="panel min-w-0 space-y-5">
      <label class="block">Data preferată
        <input v-model="date" class="field" type="date" :min="localDate()" />
      </label>
      <ChoiceGroup v-model="slot" title="Interval orar" :options="slots" />
      <label class="block">Alte detalii (opțional)
        <textarea v-model.trim="notes" class="field" rows="3" maxlength="500"></textarea>
      </label>
      <p v-if="error" role="alert" class="text-red-700">{{ error }}</p>
      <div class="flex flex-wrap justify-end gap-4">
        <button type="button" @click="emit('cancel')">Renunță</button>
        <button type="submit" class="primary">Trimite cererea</button>
      </div>
    </section>
  </form>
</template>
