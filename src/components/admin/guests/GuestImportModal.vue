<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Background overlay -->
    <div
      class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
      aria-hidden="true"
    ></div>

    <!-- Modal panel -->
    <div
      class="relative bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all w-auto max-w-4xl"
    >
      <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
        <div class="sm:flex sm:items-start">
          <div
            class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-100 sm:mx-0 sm:h-10 sm:w-10"
          >
            <IconUsersPlus class="h-6 w-6 text-accent-600" />
          </div>
          <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
            <h3
              class="text-lg leading-6 font-medium text-gray-900"
              id="modal-title"
            >
              Importar Invitados
            </h3>
            <div class="mt-4 space-y-3">
              <input
                type="file"
                @change="handleFileUpload"
                accept=".csv"
                class="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div class="mt-4 overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Nombre
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Email
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Teléfono
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Ceremonia Civil
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Acompañante
                </th>
                <th
                  scope="col"
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Tipo
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="guest in guests" :key="guest.email">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ guest.name }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ guest.email }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ guest.phone }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ guest.civilCeremony ? "Sí" : "No" }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ guest.allowedCompanion ? "Sí" : "No" }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ guest.type }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
        <button
          @click="importGuests"
          class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-accent-600 text-base font-medium text-white hover:bg-accent-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-500 sm:ml-3 sm:w-auto sm:text-sm"
        >
          Aceptar
        </button>
        <button
          @click="$emit('close')"
          class="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:w-auto sm:text-sm"
        >
          Cerrar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Papa from "papaparse";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import { IconUsersPlus } from "@tabler/icons-vue";

const guestsStore = useGuestsStore();
const { addToast } = useToast();
interface Guest {
  name: string;
  email: string;
  phone: string;
  civilCeremony: boolean;
  allowedCompanion: boolean;
  type?: string;
}

const typesGuest = {
  friend: "friend",
  family: "family",
  individual: "individual",
  amigo: "friend",
  familia: "family",
};

const typeGuest = (t: keyof typeof typesGuest): string => {
  return typesGuest[t] || "individual";
};

const guests = ref<Guest[]>([]);

const handleFileUpload = (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (!input.files?.length) return;

  const file = input.files[0];
  Papa.parse(file, {
    header: true,
    complete: (results) => {
      guests.value = results.data
        .filter((row: any) => row.name && row.phone) // Filter out empty rows
        .map((row: any) => ({
          name: row.name,
          email: row.email,
          phone: row.phone.includes("+")
            ? row.phone.replace(/ /g, "")
            : `+${row.phone.replace(/ /g, "")}`,
          civilCeremony: row.civilCeremony.toLowerCase() === "true",
          allowedCompanion: row.allowedCompanion.toLowerCase() === "true",
          type: typeGuest(row.type),
        }));
    },
    error: (error) => {
      addToast(`Error al leer el archivo CSV: ${error.message}`, "error");
    },
  });
};

const importGuests = async () => {
  const promises = guests.value.map((guest) => guestsStore.addGuest(guest));
  const results = await Promise.allSettled(promises);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      addToast(
        `Invitado ${guests.value[index].name} agregado correctamente`,
        "success"
      );
    } else {
      addToast(
        `Error al agregar invitado ${guests.value[index].name}`,
        "error"
      );
    }
  });

  emit("close");
};
import { defineEmits } from "vue";

const emit = defineEmits(["close"]);
</script>

<style scoped>
/* Add your styles here */
</style>
