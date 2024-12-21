<script setup lang="ts">
import { onBeforeMount } from "vue";
import { useGuestsStore } from "@/stores/guests";
import AdminHeader from "@/components/admin/AdminHeader.vue";
import StatsCard from "@/components/admin/StatsCard.vue";
import ActionCard from "@/components/admin/ActionCard.vue";

import UserCheck from "@/components/icons/UserCheck.vue";
import UserQuestion from "@/components/icons/UserQuestion.vue";
import Users from "@/components/icons/Users.vue";
import MeatOff from "@/components/icons/MeatOff.vue";
import UsersGroup from "@/components/icons/UsersGroup.vue";
import User from "@/components/icons/User.vue";

const guestsStore = useGuestsStore();

onBeforeMount(async () => {
  await guestsStore.fetchGuests();
});

const stats = [
  {
    title: "Total de Invitados",
    value: guestsStore.totalGuests,
    icon: User,
  },
  {
    title: "Confirmados",
    value: guestsStore.confirmedCount,
    icon: UserCheck,
  },
  {
    title: "Pendientes",
    value: guestsStore.pendingCount,
    icon: UserQuestion,
  },
  {
    title: "Total Acompañantes",
    value: guestsStore.guestCompanionsCount,
    icon: Users,
  },
  {
    title: "Familia / Amigos ",
    value: guestsStore.guestsByTypeCount,
    icon: UsersGroup,
  },
  {
    title: "Restricciones Alimentarias",
    value: guestsStore.dietaryRestrictionsCount,
    icon: MeatOff,
  },
  {
    title: "Lista total (Confirmados + Acompañantes)",
    value: guestsStore.totalGuestsAndCompanions,
    icon: Users,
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
