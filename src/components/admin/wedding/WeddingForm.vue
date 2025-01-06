<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useWeddingStore } from "@/stores/wedding";
import { useToast } from "@/composables/useToast";
import Button from "@/components/common/Button.vue";

const weddingStore = useWeddingStore();
const { addToast } = useToast();
const weddingData = ref({
  couple: {
    names: "",
    welcomeMessage: "",
    story: "",
    mainImage: "",
    invitationImage: "",
  },
  event: {
    date: "",
    ceremony: {
      time: "",
      venue: {
        name: "",
        address: "",
        coordinates: {
          lat: 0,
          lng: 0,
        },
        mapsUrl: "",
        mapsCodePlus: "",
      },
    },
  },
});
const form = ref({
  ...weddingData.value,
});

onMounted(async () => {
  await weddingStore.fetchWeddingData();
  console.log(weddingStore.data);
  if (weddingStore.data) {
    weddingData.value = {
      couple: {
        names: weddingStore.data.couple?.names || "",
        welcomeMessage: weddingStore.data.couple?.welcomeMessage || "",
        story: weddingStore.data.couple?.story || "",
        mainImage: weddingStore.data.couple?.mainImage || "",
        invitationImage: weddingStore.data.couple?.invitationImage || "",
      },
      event: {
        date: weddingStore.data.event?.date.slice(0, 16) || "",
        ceremony: {
          time: weddingStore.data.event?.ceremony.time || "",
          venue: {
            name: weddingStore.data.event?.ceremony.venue.name || "",
            address: weddingStore.data.event?.ceremony.venue.address || "",
            coordinates: {
              lat: parseFloat(
                weddingStore.data.event?.ceremony.venue.coordinates.lat?.toString() ||
                  "0"
              ),
              lng: parseFloat(
                weddingStore.data.event?.ceremony.venue.coordinates.lng?.toString() ||
                  "0"
              ),
            },
            mapsUrl: weddingStore.data.event?.ceremony.venue.mapsUrl || "",
            mapsCodePlus:
              weddingStore.data.event?.ceremony.venue.mapsCodePlus || "",
          },
        },
      },
    };
    form.value = { ...weddingData.value };
  }
});
const isSubmitting = ref(false);

const handleSubmit = async () => {
  isSubmitting.value = true;

  try {
    await weddingStore.updateWeddingData({
      couple: form.value.couple,
      event: form.value.event,
    });
    addToast("Datos actualizados correctamente", "success");
  } catch (error) {
    addToast("Error al guardar los datos", "error");
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-8">
    <!-- Couple Information -->
    <div
      class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-accent-100"
    >
      <h3 class="text-lg font-medium text-gray-900 mb-4">
        Información de los Novios
      </h3>

      <div class="grid grid-cols-1 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Nombres
          </label>
          <input
            v-model="form.couple.names"
            type="text"
            required
            class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Mensaje de Bienvenida
          </label>
          <textarea
            v-model="form.couple.welcomeMessage"
            rows="3"
            class="w-full px-4 py-2 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
          ></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Historia
          </label>
          <textarea
            v-model="form.couple.story"
            rows="4"
            class="w-full px-4 py-2 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
          ></textarea>
        </div>
      </div>
    </div>

    <!-- Event Information -->
    <div
      class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-accent-100"
    >
      <h3 class="text-lg font-medium text-gray-900 mb-4">
        Información del Evento
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Fecha y Hora
          </label>
          <input
            v-model="form.event.date"
            type="datetime-local"
            required
            class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
          />
        </div>
      </div>

      <!-- Ceremony Venue -->
      <div class="mt-6">
        <h4 class="text-md font-medium text-gray-700 mb-4">Ceremonia</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Lugar
            </label>
            <input
              v-model="form.event.ceremony.venue.name"
              type="text"
              required
              class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Dirección
            </label>
            <input
              v-model="form.event.ceremony.venue.address"
              type="text"
              required
              class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Form Actions -->
    <div class="flex justify-end space-x-4">
      <Button
        type="button"
        variant="outline"
        @click="$router.push('/admin/dashboard')"
      >
        Cancelar
      </Button>
      <Button type="submit" variant="primary" :loading="isSubmitting">
        Guardar Cambios
      </Button>
    </div>
  </form>
</template>
