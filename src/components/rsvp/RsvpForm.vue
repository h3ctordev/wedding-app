<script setup lang="ts">
import { ref } from "vue";
import type { Guest } from "@/types/guest";
import type { RsvpFormData } from "@/types/rsvp";

const props = defineProps<{
  guest: Guest;
  permittedEdit: boolean;
}>();

const emit = defineEmits<{
  (e: "submit", data: RsvpFormData): void;
}>();

const form = ref<RsvpFormData>({
  willAttend: props.guest.status === "confirmed",
  hasCompanion: props.guest.hasCompanion ?? false,
  allowedCompanion: props.guest.allowedCompanion,
  companionName: props.guest.companionName ?? "",
  dietaryRestrictions: props.guest.dietaryRestrictions ?? "",
  additionalNotes: props.guest.additionalNotes ?? "",
});

const handleSubmit = () => {
  emit("submit", form.value);
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-8">
    <!-- Attendance -->
    <div class="bg-background-50 p-4 rounded-xl">
      <label
        class="block text-gray-800 font-medium mb-6 text-center text-md md:text-lg"
      >
        ¿Nos acompañarás en este día tan especial?
      </label>
      <div class="flex justify-center gap-10 text-sm md:text-base">
        <label class="flex items-center space-x-3 cursor-pointer group my-2">
          <input
            type="radio"
            v-model="form.willAttend"
            :value="true"
            class="form-radio text-accent-600 focus:ring-accent-400"
            :disabled="!permittedEdit"
          />
          <span
            class="text-gray-700 group-hover:text-accent-600 transition-colors"
          >
            Sí, con mucha alegría
          </span>
        </label>
        <label class="flex items-center space-x-3 cursor-pointer group my-2">
          <input
            type="radio"
            v-model="form.willAttend"
            :value="false"
            class="form-radio text-gray-400 focus:ring-gray-300"
            :disabled="!permittedEdit"
          />
          <span
            class="text-gray-700 group-hover:text-gray-900 transition-colors"
          >
            Lo siento, no podré asistir
          </span>
        </label>
      </div>
    </div>

    <template v-if="guest.allowedCompanion">
      <!-- Companion -->
      <div
        v-if="guest.allowedCompanion"
        class="bg-background-50 p-6 rounded-xl"
      >
        <label class="block text-gray-800 font-medium mb-4 text-center text-lg">
          ¿Vendrás con acompañante?
        </label>
        <div class="flex justify-center gap-6">
          <label class="flex items-center space-x-3 cursor-pointer group">
            <input
              type="radio"
              v-model="form.hasCompanion"
              :value="true"
              class="form-radio text-accent-600 focus:ring-accent-400"
              :disabled="!permittedEdit || !form.willAttend"
            />
            <span
              class="text-gray-700 group-hover:text-accent-600 transition-colors"
              >Sí</span
            >
          </label>
          <label class="flex items-center space-x-3 cursor-pointer group">
            <input
              type="radio"
              v-model="form.hasCompanion"
              :value="false"
              class="form-radio text-gray-400 focus:ring-gray-300"
              :disabled="!permittedEdit"
            />
            <span
              class="text-gray-700 group-hover:text-gray-900 transition-colors"
              >No</span
            >
          </label>
        </div>
      </div>

      <!-- Companion Name -->
      <div v-if="guest.allowedCompanion" class="space-y-2">
        <label class="block text-gray-700 font-medium text-center">
          Nombre de tu acompañante
        </label>
        <input
          v-model="form.companionName"
          type="text"
          required
          class="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent-200 focus:border-accent-300 transition-colors"
          placeholder="Escribe el nombre de tu acompañante"
          :disabled="!permittedEdit || !form.willAttend"
        />
      </div>
    </template>
    <!-- Dietary Restrictions -->
    <div class="space-y-2">
      <label class="block text-gray-700 font-medium text-center">
        ¿Tienes alguna restricción alimentaria?
      </label>
      <textarea
        v-model="form.dietaryRestrictions"
        rows="3"
        class="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent-200 focus:border-accent-300 transition-colors"
        placeholder="Cuéntanos si tienes alguna alergia o restricción alimentaria"
        :disabled="!permittedEdit || !form.willAttend"
      ></textarea>
    </div>

    <!-- Additional Notes -->
    <div class="space-y-2">
      <label class="block text-gray-700 font-medium text-center">
        Notas adicionales
      </label>
      <textarea
        v-model="form.additionalNotes"
        rows="3"
        class="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-accent-200 focus:border-accent-300 transition-colors"
        placeholder="¿Algo más que debamos saber?"
        :disabled="!permittedEdit || !form.willAttend"
      ></textarea>
    </div>

    <!-- Submit Button -->
    <button
      type="submit"
      :disabled="!permittedEdit || !form.willAttend"
      class="w-full bg-gradient-to-r from-accent-400 to-accent-500 text-white py-4 rounded-xl font-medium hover:from-accent-500 hover:to-accent-600 transition-colors transform hover:scale-[1.02] transition-transform duration-200 shadow-md hover:shadow-lg"
    >
      Confirmar Asistencia
    </button>
  </form>
</template>
