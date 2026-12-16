<script setup>
import { computed, ref } from "vue";
import { roles } from "../demo.js";

const emit = defineEmits(["login"]);
const role = ref(roles[0]);
const email = ref("");
const password = ref("");
const showPassword = ref(false);
const submitted = ref(false);
const demoEmail = computed(() => role.value.name.toLowerCase() + "@gmail.com");
const demoPassword = computed(() => role.value.name + "1234");

const error = computed(() => {
  if (!submitted.value) return "";
  if (!email.value) return "Completează adresa de e-mail.";
  if (password.value.length < 8) return "Parola trebuie să aibă cel puțin 8 caractere.";
  if (email.value.toLowerCase() !== demoEmail.value || password.value !== demoPassword.value) {
    return "Verifică adresa și parola pentru rolul ales.";
  }
  return "";
});

function resetForm() {
  submitted.value = false;
  email.value = "";
  password.value = "";
  showPassword.value = false;
}

function login() {
  submitted.value = true;
  if (error.value) return;
  emit("login", role.value);
}
</script>

<template>
  <form class="mx-auto max-w-lg space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:mt-6 sm:p-9"
    autocomplete="off" novalidate @submit.prevent="login">
    <h1 class="text-3xl font-semibold">Intră în cont</h1>
    <p class="text-sm text-slate-600">Demonstrație locală. Nu introduce date personale.</p>
    <fieldset>
      <legend class="mb-2 font-medium">Alege rolul</legend>
      <div class="grid grid-cols-3 gap-2">
        <label v-for="item in roles" :key="item.name" class="cursor-pointer">
          <input v-model="role" type="radio" name="role" :value="item" class="peer sr-only" @change="resetForm" />
          <span class="flex flex-col items-center gap-1 rounded-xl border border-slate-300 py-3 text-sm font-medium peer-checked:border-teal-700 peer-checked:bg-teal-50 peer-checked:text-teal-800 peer-focus-visible:ring-2">
            <i class="bi text-xl" :class="item.icon" aria-hidden="true"></i>
            {{ item.name }}
          </span>
        </label>
      </div>
    </fieldset>
    <label class="block font-medium">
      E-mail
      <input v-model.trim="email" type="email" required placeholder="nume@example.test"
        class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal focus:outline-teal-700" />
    </label>
    <div>
      <label for="password" class="font-medium">Parolă</label>
      <div class="relative mt-1">
        <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'"
          required minlength="8" placeholder="Minimum 8 caractere"
          class="w-full rounded-lg border border-slate-300 py-3 pr-14 pl-3 focus:outline-teal-700" />
        <button type="button" :aria-label="showPassword ? 'Ascunde parola' : 'Arată parola'"
          class="absolute inset-y-0 right-0 cursor-pointer px-4" @click="showPassword = !showPassword">
          <i class="bi text-lg" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'" aria-hidden="true"></i>
        </button>
      </div>
    </div>
    <p v-if="error" role="alert" class="text-sm text-red-700">{{ error }}</p>
    <button type="submit" class="w-full cursor-pointer rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800">
      Autentifică-te
    </button>
  </form>
</template>
