<script setup>
defineProps({ message: String });
</script>

<template>
  <p role="status" class="panel text-center text-slate-600">{{ message }}</p>
</template>
