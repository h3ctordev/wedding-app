<script setup lang="ts">
import { defineProps, defineEmits, computed } from "vue";
import type { Guest } from "@/types/guest";
import { formatGuestStatus, formatGuestType } from "@/utils/guest";
import Button from "@/components/common/Button.vue";

const props = defineProps<{
  show: boolean;
  guest: Guest | null;
}>();

console.log(props.guest);

const emit = defineEmits(["close"]);

const close = () => {
  emit("close");
};

const guestStatus = computed(() => {
  return formatGuestType(props.guest?.type || "individual");
});

const guestType = computed(() => {
  return formatGuestStatus(props.guest?.status || "pending");
});
</script>
<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
  >
    <div class="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg">
      <h2 class="text-2xl font-bold mb-4">Detalles del Invitado</h2>
      <div v-if="guest">
        <table class="w-full text-left">
          <tbody>
            <tr>
              <td class="font-semibold">Nombre:</td>
              <td>{{ guest.name }}</td>
            </tr>
            <tr>
              <td class="font-semibold">Email:</td>
              <td>{{ guest.email }}</td>
            </tr>
            <tr>
              <td class="font-semibold">Teléfono:</td>
              <td>{{ guest.phone }}</td>
            </tr>
            <tr>
              <td class="font-semibold">Permite Acompañante:</td>
              <td>
                <span
                  :class="
                    guest.allowedCompanion
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  "
                  class="inline-block px-2 py-1 rounded-full text-sm font-medium"
                >
                  {{ guest.allowedCompanion ? "Sí" : "No" }}
                </span>
              </td>
            </tr>
            <tr>
              <td class="font-semibold">Ceremonia Civil:</td>
              <td>
                <span
                  :class="
                    guest.civilCeremony
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  "
                  class="inline-block px-2 py-1 rounded-full text-sm font-medium"
                >
                  {{ guest.civilCeremony ? "Sí" : "No" }}
                </span>
              </td>
            </tr>
            <tr>
              <td class="font-semibold">Tipo:</td>
              <td>{{ guestStatus }}</td>
            </tr>
            <tr>
              <td class="font-semibold">Estado:</td>
              <td>{{ guestType }}</td>
            </tr>

            <tr>
              <td class="font-semibold">Restricciones Alimentarias:</td>
              <td>{{ guest.dietaryRestrictions || "-" }}</td>
            </tr>
            <tr>
              <td class="font-semibold">Notas:</td>
              <td>{{ guest.additionalNotes || "-" }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="mt-6 flex justify-end">
        <Button @click="close" variant="primary" size="sm">
          <!-- class="px-4 py-2 bg-accent-500 text-white rounded-full hover:bg-accent-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-200" -->
          Cerrar
        </Button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-accent-500 {
  background-color: #ff6b6b; /* Ajusta el color de acento según tu diseño */
}

.bg-accent-600 {
  background-color: #ff4b4b; /* Ajusta el color de acento según tu diseño */
}

.focus\:ring-accent-200 {
  --tw-ring-color: #ffcccc; /* Ajusta el color de acento según tu diseño */
}
</style>
