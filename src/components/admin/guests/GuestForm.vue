<script setup lang="ts">
import { ref } from "vue";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import Button from "@/components/common/Button.vue";
import type { Guest } from "@/types/guest";

const props = defineProps<{
  guest?: Guest;
  isEdit?: boolean;
}>();

const emit = defineEmits<{
  (e: "submit"): void;
  (e: "cancel"): void;
}>();

const guestsStore = useGuestsStore();
const { addToast } = useToast();

const form = ref({
  name: props.guest?.name || "",
  email: props.guest?.email || "",
  phone: props.guest?.phone || "",
  type: props.guest?.type || "individual",
  maxGuests: props.guest?.maxGuests || 1,
  civilCeremony: props.guest?.civilCeremony || false,
  allowedCompanion: props.guest?.allowedCompanion || false,
  dietaryRestrictions: props.guest?.dietaryRestrictions || "",
  additionalNotes: props.guest?.additionalNotes || "",
});

const isSubmitting = ref(false);

const handleSubmit = async () => {
  isSubmitting.value = true;
  if (!form.value.phone) {
    addToast("El teléfono es obligatorio", "error");
    isSubmitting.value = false;
    return;
  }
  try {
    if (props.isEdit && props.guest) {
      await guestsStore.updateGuest(props.guest.code, {
        ...form.value,
        phone: form.value.phone.replace(/ /g, ""),
      });
      addToast("Invitado actualizado correctamente", "success");
    } else {
      await guestsStore.addGuest({
        ...form.value,
        status: "pending",
        allowedCompanion: form.value.allowedCompanion,
      });
      addToast("Invitado agregado correctamente", "success");
    }

    emit("submit");
  } catch (error) {
    addToast("Error al guardar el invitado", "error");
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Basic Information -->
    <div class="flex flex-row items-center justify-between">
      <h2 class="text-2xl font-script text-accent-600 mb-6">Editar Invitado</h2>

      <div class="flex items-center space-x-10">
        <label class="items-center space-x-2">
          <input
            v-model="form.civilCeremony"
            type="checkbox"
            class="rounded border-gray-300 text-accent-600 focus:ring-accent-500"
          />
          <span class="text-sm text-gray-700">Civil</span>
        </label>
        <label class="items-center space-x-2">
          <input
            v-model="form.allowedCompanion"
            type="checkbox"
            class="rounded border-gray-300 text-accent-600 focus:ring-accent-500"
          />
          <span class="text-sm text-gray-700">Permite acompañante</span>
        </label>
      </div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Nombre
        </label>
        <input
          v-model="form.name"
          type="text"
          required
          class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          v-model="form.email"
          type="email"
          class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Teléfono
        </label>
        <input
          v-model="form.phone"
          type="tel"
          class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Tipo de Invitado
        </label>
        <select
          v-model="form.type"
          class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
        >
          <option value="individual">Individual</option>
          <option value="family">Familia</option>
          <option value="friend">Amigo</option>
        </select>
      </div>
    </div>

    <!-- Additional Information -->
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Restricciones Alimentarias
        </label>
        <textarea
          v-model="form.dietaryRestrictions"
          rows="3"
          class="w-full px-4 py-2 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
        ></textarea>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Notas Adicionales
        </label>
        <textarea
          v-model="form.additionalNotes"
          rows="3"
          class="w-full px-4 py-2 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300"
        ></textarea>
      </div>
    </div>

    <!-- Form Actions -->
    <div class="flex justify-end space-x-4">
      <Button type="button" variant="outline" @click="$emit('cancel')">
        Cancelar
      </Button>
      <Button type="submit" variant="primary" :loading="isSubmitting">
        {{ isEdit ? "Actualizar" : "Guardar" }}
      </Button>
    </div>
  </form>
</template>
