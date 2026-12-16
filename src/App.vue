<script setup>
import { ref, watch } from "vue";
import { initialCars, initialRequests, roles } from "./demo.js";
import LoginView from "./views/LoginView.vue";
import HomeView from "./views/HomeView.vue";
import ProgramareView from "./views/ProgramareView.vue";
import AtelierView from "./views/AtelierView.vue";
import GarajView from "./views/GarajView.vue";
import StocuriView from "./views/StocuriView.vue";

const role = ref(roles.find(item => item.name === sessionStorage.getItem("mechauto.role")));
const page = ref(role.value?.pages[0]);
const cars = ref(JSON.parse(sessionStorage.getItem("mechauto.cars")) ?? initialCars);
const requests = ref(JSON.parse(sessionStorage.getItem("mechauto.requests")) ?? initialRequests);
const notice = ref("");

watch(cars, value => sessionStorage.setItem("mechauto.cars", JSON.stringify(value)), { deep: true });
watch(requests, value => sessionStorage.setItem("mechauto.requests", JSON.stringify(value)), { deep: true });

function navigate(next, message = "") {
  page.value = next;
  notice.value = message;
  window.scrollTo(0, 0);
}

function changeRole(next) {
  role.value = next;
  if (next) sessionStorage.setItem("mechauto.role", next.name);
  else sessionStorage.removeItem("mechauto.role");
  navigate(next?.pages[0]);
}

function createRequest(data) {
  requests.value.unshift({ ...data, id: requests.value.length + 1, status: "De preluat" });
  navigate("Programările mele", "Cererea a fost trimisă la atelier pentru " + data.car.plate + ".");
}

function advance(request) {
  if (role.value.name !== "Mecanic") return;
  if (request.status === "De preluat") {
    request.mechanic = "Mihai Ionescu";
    request.status = "În lucru";
  } else if (request.status === "În lucru") {
    request.status = "Finalizată";
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-brand">
    <header class="bg-brand text-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <span class="border-l-4 border-accent pl-3 text-xl font-bold">MechAuto</span>
        <template v-if="role">
          <nav aria-label="Navigare principală" class="order-last flex w-full flex-wrap gap-3 text-sm sm:order-none sm:w-auto sm:gap-6">
            <button v-for="item in role.pages" :key="item" :aria-current="page === item ? 'page' : null"
              class="border-b-2 border-transparent py-2 hover:text-accent aria-[current=page]:border-accent"
              @click="navigate(item)">{{ item }}</button>
          </nav>
          <button class="text-sm hover:text-accent" @click="changeRole(null)">{{ role.name }} · Ieși din cont</button>
        </template>
      </div>
    </header>
    <main class="mx-auto max-w-6xl px-4 py-8">
      <p v-if="notice" role="status" class="mb-5 rounded-lg bg-teal-100 p-4 text-teal-900">{{ notice }}</p>
      <LoginView v-if="!role" @login="changeRole" />
      <HomeView v-else-if="page === 'Programările mele'" :cars="cars" :requests="requests" @book="navigate('Programare nouă')" />
      <ProgramareView v-else-if="page === 'Programare nouă'" :cars="cars" :requests="requests"
        @submit-request="createRequest" @cancel="navigate('Programările mele')" />
      <GarajView v-else-if="page === 'Garaj'" :cars="cars" @add="cars.push($event)" />
      <AtelierView v-else-if="page === 'Atelier'" :requests="requests" @advance="advance" />
      <StocuriView v-else-if="page === 'Stocuri'" />
    </main>
  </div>
</template>
