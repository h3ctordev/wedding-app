<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import AdminHeader from "@/components/admin/AdminHeader.vue";
import AdminBreadcrumbs from "@/components/admin/AdminBreadcrumbs.vue";
import Button from "@/components/common/Button.vue";

const router = useRouter();
const guestsStore = useGuestsStore();
const { addToast } = useToast();

interface GuestForm {
  name: string;
  email?: string;
  phone: string;
  type: "individual" | "family" | "friend";
  maxGuests: number;
  allowedCompanion: boolean;
  civilCeremony: boolean;
  dietaryRestrictions: string;
  additionalNotes: string;
}

const form = ref<GuestForm>({
  name: "",
  email: "",
  phone: "",
  type: "individual",
  maxGuests: 1,
  allowedCompanion: false,
  civilCeremony: false,
  dietaryRestrictions: "",
  additionalNotes: "",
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
    await guestsStore.addGuest({
      ...form.value,
      status: "pending",
      allowedCompanion: form.value.allowedCompanion,
      civilCeremony: form.value.civilCeremony,
      email: form.value.email || "",
      phone: form.value.phone.replace(/ /g, ""),
    });

    addToast("Invitado agregado correctamente", "success");
    router.push("/admin/guests");
  } catch (error) {
    addToast("Error al agregar invitado", "error");
  } finally {
    isSubmitting.value = false;
  }
};

const handleCancel = () => {
  router.push("/admin/guests");
};
</script>

<template>
  <div class="min-h-screen bg-background">
    <AdminHeader />

    <main class="py-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumbs -->
        <div class="mb-6">
          <AdminBreadcrumbs />
        </div>

        <!-- Form Container -->
        <div
          class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-accent-100"
        >
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="flex flex-row items-center justify-between">
              <h2 class="text-2xl font-script text-accent-600 mb-6">
                Agregar Invitado
              </h2>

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

            <!-- Basic Information -->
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
                  placeholder="Nombre del invitado"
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
                  placeholder="correo@ejemplo.com"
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
                  placeholder="+56912345678"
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
                  placeholder="Alergias, restricciones o preferencias alimentarias"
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
                  placeholder="Información adicional relevante"
                ></textarea>
              </div>
            </div>

            <!-- Form Actions -->
            <div class="flex justify-end space-x-4">
              <Button type="button" variant="outline" @click="handleCancel">
                Cancelar
              </Button>
              <Button type="submit" variant="primary" :loading="isSubmitting">
                Guardar
              </Button>
            </div>
          </form>
        </div>
      </div>
    </main>
  </div>
</template>
