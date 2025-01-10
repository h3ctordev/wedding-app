<script setup lang="ts">
import { ref, onMounted, computed } from "vue";

interface Guest {
  code: string;
  name: string;
  companionName?: string;
  dietaryRestrictions?: string;
  civilCeremony: boolean;
}

const props = defineProps<{
  guests: Guest[];
}>();

const countCivilCeremony = computed(() => {
  return props.guests.filter((guest) => guest.civilCeremony).length;
});
</script>

<template>
  <div class="bg-white rounded-2xl shadow p-6">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50/50">
          <tr>
            <th
              v-for="header in [
                'Nombre',
                'Acompañante',
                'Alimento',
                `Civil(${countCivilCeremony})`,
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
          <tr v-for="guest in guests" :key="guest.code">
            <td class="px-6 py-4 whitespace-nowrap sticky left-0 bg-white">
              <div class="text-sm font-medium text-gray-900">
                {{ guest.name }}
              </div>
              <div class="text-sm text-gray-500">{{ guest.code }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ guest.companionName || "-" }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ guest.dietaryRestrictions || "-" }}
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
