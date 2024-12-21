<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import { formatGuestStatus } from "@/utils/guest";
import type { Guest } from "@/types/guest";

const { addToast } = useToast();

const props = defineProps<{
  searchQuery: string;
  selectedStatus: string;
  selectedType: string;
}>();

const emit = defineEmits<{
  (e: "delete", guest: Guest): void;
  (e: "share", guest: Guest): void;
}>();

const hoverEdit = ref(false);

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
                'Email',
                'Teléfono',
                'Estado',
                'Preferencias',
                'Notas',
                'Compañia',
                'Acciones',
              ]"
              :key="header"
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              {{ header }}
            </th>
          </tr>
        </thead>
        <tbody class="bg-white/50 divide-y divide-gray-200">
          <tr v-for="guest in filteredGuests" :key="guest.code">
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-sm font-medium text-gray-900">
                {{ guest.name }}
              </div>
              <div class="text-sm text-gray-500">{{ guest.code }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ guest.email || "-" }}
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
              {{ guest.dietaryRestrictions || "-" }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ guest.additionalNotes || "-" }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ guest.companionName || "-" }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-accent-500">
              <div class="flex space-x-1">
                <button
                  type="button"
                  class="text-white border border-accent-900 hover:bg-accent-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-accent-300 font-medium rounded-full text-sm p-2 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:focus:ring-accent-800 dark:hover:bg-accent-500"
                  @click="$router.push(`/admin/guests/${guest.code}/edit`)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-file-pencil"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                    <path
                      d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
                    />
                    <path d="M10 18l5 -5a1.414 1.414 0 0 0 -2 -2l-5 5v2h2z" />
                  </svg>
                  <span class="sr-only">Editar</span>
                </button>
                <button
                  class="text-white border border-accent-700 hover:bg-accent-700 hover:text-white focus:ring-2 focus:outline-none focus:ring-accent-300 font-medium rounded-full text-sm p-2 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:focus:ring-accent-800 dark:hover:bg-accent-500"
                  @click="$emit('delete', guest)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-file-x"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                    <path
                      d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"
                    />
                    <path d="M10 12l4 4m0 -4l-4 4" />
                  </svg>
                  <span class="sr-only"> Eliminar </span>
                </button>
                <button
                  class="text-white border border-accent-700 hover:bg-accent-700 hover:text-white focus:ring focus:outline-none focus:ring-accent-300 font-small rounded-full text-sm p-2 text-center inline-flex items-center dark:border-accent-500 dark:text-accent-500 dark:hover:text-white dark:focus:ring-accent-800 dark:hover:bg-accent-500"
                  @click="$emit('share', guest)"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="icon icon-tabler icons-tabler-outline icon-tabler-file-symlink"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M4 21v-4a3 3 0 0 1 3 -3h5" />
                    <path d="M9 17l3 -3l-3 -3" />
                    <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                    <path
                      d="M5 11v-6a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-9.5"
                    />
                  </svg>
                  <span class="sr-only"> Comparir </span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
