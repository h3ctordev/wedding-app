<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import { formatGuestType, formatGuestStatus } from "@/utils/guest";
import type { Guest } from "@/types/guest";

const { addToast } = useToast();

const props = defineProps<{
  searchQuery: string;
  selectedStatus: string;
  selectedType: string;
}>();

const emit = defineEmits<{
  (e: "delete", guest: Guest): void;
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
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              <div class="flex space-x-2">
                <button
                  class="text-accent-600 hover:text-accent-900"
                  @click="$router.push(`/admin/guests/${guest.code}/edit`)"
                >
                  Editar
                </button>
                <button
                  class="text-red-600 hover:text-red-900"
                  @click="$emit('delete', guest)"
                >
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
