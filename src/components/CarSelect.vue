<script setup>
defineProps({ cars: Array, all: Boolean });
const plate = defineModel();
</script>

<template>
  <label class="block font-medium">Mașină
    <select v-model="plate" class="field">
      <option v-if="all" value="">Toate mașinile</option>
      <option v-for="car in cars" :key="car.plate" :value="car.plate">
        {{ car.model }} · {{ car.plate }}
      </option>
    </select>
  </label>
</template>
