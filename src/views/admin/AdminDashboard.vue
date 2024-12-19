<script setup lang="ts">
import { onBeforeMount } from "vue";
import { useGuestsStore } from "@/stores/guests";
import AdminHeader from "@/components/admin/AdminHeader.vue";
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
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  },
  {
    title: "Confirmados",
    value: guestsStore.confirmedCount,
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Pendientes",
    value: guestsStore.pendingCount,
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Restricciones Alimentarias",
    value: guestsStore.dietaryRestrictionsCount,
    icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
  },
  {
    title: "Familia / Amigos ",
    value: guestsStore.guestsByTypeCount,
    icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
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
      </div>
    </main>
  </div>
</template>
