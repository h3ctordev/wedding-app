<script setup lang="ts">
import { computed, onBeforeMount, ref } from "vue";
import { useGuestsStore } from "@/stores/guests";
import AdminHeader from "@/components/admin/AdminHeader.vue";
import DailyActivityChart from "../../components/admin/DailyActivityChart.vue";
import GuestConfirmedDetails from "@/components/admin/guests/GuestConfirmedDetails.vue";
import StatsCard from "@/components/admin/StatsCard.vue";
import ActionCard from "@/components/admin/ActionCard.vue";

const guestsStore = useGuestsStore();

onBeforeMount(async () => {
  await guestsStore.fetchGuests();
});

const stats = [
  {
    title: "Total de Invitados",
    value: guestsStore.totalGuests,
    icon: "IconUser",
  },
  {
    title: "Confirmados",
    value: guestsStore.confirmedCount,
    icon: "IconUserCheck",
  },
  {
    title: "Cancelados",
    value: guestsStore.declinedCount,
    icon: "IconUserCancel",
  },
  {
    title: "Pendientes",
    value: guestsStore.pendingCount,
    icon: "IconUserQuestion",
  },
  {
    title: "Total Acompañantes",
    value: guestsStore.guestCompanionsCount,
    icon: "IconUsers",
  },
  {
    title: "Familia / Amigos ",
    value: guestsStore.guestsByTypeCount,
    icon: "IconUsersGroup",
  },
  {
    title: "Restricciones Alimentarias",
    value: guestsStore.dietaryRestrictionsCount,
    icon: "IconMeatOff",
  },
  {
    title: "Lista total",
    subtitle: "Confirmados y Acompañantes + Novios",
    value: `${guestsStore.totalGuestsAndCompanions} + 2 = ${
      guestsStore.totalGuestsAndCompanions + 2
    }`,
    icon: "IconUsers",
  },
];

const actions = [
  {
    title: "Gestionar Invitados",
    description: "Ver y editar la lista de invitados",
    to: "/admin/guests",
  },
  {
    title: "Agregar Invitado",
    description: "Crear nueva invitación",
    to: "/admin/guests/add",
  },
  {
    title: "Datos de la Boda",
    description: "Editar información del evento",
    to: "/admin/wedding",
  },
];

const declinedDailies = guestsStore.howManyGuestsDeclinedByDay;
const confirmedDailies = guestsStore.howManyGuestsConfirmedByDay;
const pendingDailies = guestsStore.howManyGuestsPendingByDay;
const totalDailies = guestsStore.howManyGuestsTotalByDay;
const guestConfirmed = computed(() => guestsStore.guestsConfirmed);
const days = ref(import.meta.env?.VITE_DAYS_RANGE || 7);
</script>

<template>
  <div class="min-h-screen bg-background">
    <AdminHeader />

    <main class="py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Statistics Grid -->
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard v-for="stat in stats" :key="stat.title" v-bind="stat" />
        </div>

        <!-- Quick Actions -->
        <div class="space-y-8">
          <h2 class="text-2xl font-script text-accent-600">Acciones Rápidas</h2>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ActionCard
              v-for="action in actions"
              :key="action.title"
              v-bind="action"
            />
          </div>
        </div>

        <div class="space-y-8 my-8">
          <h2 class="text-2xl font-script text-accent-600">Actividad diaria</h2>
          <div class="grid grid-cols-1 gap-4">
            <DailyActivityChart
              :declined-data="declinedDailies"
              :confirmed-data="confirmedDailies"
              :pending-data="pendingDailies"
              :total-data="totalDailies"
              :days="days"
            />
          </div>
        </div>
        <div class="space-y-8 my-8">
          <h2 class="text-2xl font-script text-accent-600">
            Detalles de Invitados Confirmados
          </h2>
          <div class="w-full">
            <GuestConfirmedDetails :guests="guestConfirmed" />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
