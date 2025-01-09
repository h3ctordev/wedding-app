<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import { formatGuestStatus } from "@/utils/guest";
import {
  IconSend,
  IconEye,
  IconTrash,
  IconEdit,
  IconRefreshDot,
} from "@tabler/icons-vue";
import type { Guest } from "@/types/guest";

const { addToast } = useToast();

const props = defineProps<{
  searchQuery: string;
  selectedStatus: string;
  selectedType: string;
}>();

defineEmits<{
  (e: "delete", guest: Guest): void;
  (e: "share", guest: Guest): void;
  (e: "showData", guest: Guest): void;
  (e: "reminder", guest: Guest): void;
}>();

const guestsStore = useGuestsStore();

const filteredGuests = computed(() => {
  return guestsStore.guests.filter((guest) => {
    const matchesSearch = guest.name
      .toLowerCase()
      .includes(props.searchQuery.toLowerCase());
    const matchesStatus =
      props.selectedStatus === "all" || guest.status === props.selectedStatus;
    const matchesType =
      props.selectedType === "all" || guest.type === props.selectedType;
    return matchesSearch && matchesStatus && matchesType;
  });
});

onMounted(async () => {
  try {
    const guests = await guestsStore.fetchGuests();
  } catch (e) {
    console.error(e);
    addToast("Ocurrió un error al cargar los invitados", "error");
  }
});
</script>

<template>
  <div
    class="bg-white/80 backdrop-blur-sm shadow rounded-2xl border border-accent-100 mt-6"
  >
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50/50">
          <tr>
            <th
              v-for="header in [
                'Nombre',
                'Teléfono',
                'Estado',
                'Acompañante',
                'Nombre Acompañante',
                'Civil',
                'Compartir',
                'Acciones',
              ]"
              :key="header"
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              :class="{ 'sticky left-0 bg-white': header === 'Nombre' }"
            >
              {{ header }}
            </th>
          </tr>
        </thead>
        <tbody class="bg-white/50 divide-y divide-gray-200">
          <tr v-for="guest in filteredGuests" :key="guest.code">
            <td class="px-6 py-4 whitespace-nowrap sticky left-0 bg-white">
              <div class="text-sm font-medium text-gray-900">
                {{ guest.name }}
              </div>
              <div class="text-sm text-gray-500">{{ guest.code }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ guest.phone || "-" }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                :class="{
                  'bg-yellow-100 text-yellow-800': guest.status === 'pending',
                  'bg-green-100 text-green-800': guest.status === 'confirmed',
                  'bg-red-100 text-red-800': guest.status === 'declined',
                }"
              >
                {{ formatGuestStatus(guest.status || "pending") }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              <span
                v-if="guest.allowedCompanion"
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                :class="{
                  'bg-green-100 text-green-800':
                    guest.hasCompanion && guest.allowedCompanion,
                  'bg-red-100 text-red-800':
                    !guest.hasCompanion || !guest.allowedCompanion,
                }"
              >
                {{ guest.hasCompanion && guest.allowedCompanion ? "Sí" : "No" }}
              </span>
              <span
                v-else
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800"
              >
                No Permitido
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ guest.companionName || "-" }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              <span
                class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                :class="{
                  'bg-green-100 text-green-800': guest.civilCeremony,
                  'bg-red-100 text-red-800': !guest.civilCeremony,
                }"
              >
                {{ guest.civilCeremony ? "Sí" : "No" }}
              </span>
            </td>
            <td
              class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 space-x-3"
            >
              <button
                class="text-white hover:bg-accent-700 hover:text-white focus:outline-none font-medium rounded-full text-sm p-1 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:hover:bg-accent-500"
                @click="$emit('share', guest)"
              >
                <IconSend size="20" />
                <span class="sr-only"> Eviar </span>
              </button>
              <button
                class="text-white hover:bg-accent-700 hover:text-white focus:outline-none font-medium rounded-full text-sm p-1 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:hover:bg-accent-500"
                @click="$emit('reminder', guest)"
              >
                <IconRefreshDot size="20" />
                <span class="sr-only"> Recordar </span>
              </button>
            </td>

            <td class="px-6 py-4 whitespace-nowrap text-sm text-accent-500">
              <div class="flex space-x-1">
                <button
                  type="button"
                  class="text-white hover:bg-accent-700 hover:text-white focus:outline-none font-medium rounded-full text-sm p-1 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:hover:bg-accent-500"
                  @click="$router.push(`/admin/guests/${guest.code}/edit`)"
                >
                  <IconEdit size="20" />
                  <span class="sr-only">Editar</span>
                </button>
                <button
                  class="text-white hover:bg-accent-700 hover:text-white focus:outline-none font-medium rounded-full text-sm p-1 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:hover:bg-accent-500"
                  @click="$emit('showData', guest)"
                >
                  <IconEye size="20" />
                  <span class="sr-only"> Mostrar </span>
                </button>
                <button
                  class="text-white hover:bg-accent-700 hover:text-white focus:outline-none font-medium rounded-full text-sm p-1 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:hover:bg-accent-500"
                  @click="$emit('delete', guest)"
                >
                  <IconTrash size="20" />
                  <span class="sr-only"> Eliminar </span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
/* Estilos adicionales para la tabla */
.table-container {
  overflow-x: auto;
}

.table-container th,
.table-container td {
  white-space: nowrap;
}

.table-container th.sticky,
.table-container td.sticky {
  position: -webkit-sticky; /* For Safari */
  position: sticky;
  left: 0;
  background-color: #6b7280 !important;
  z-index: 1;
}
</style>
