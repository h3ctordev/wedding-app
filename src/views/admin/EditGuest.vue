<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useGuestsStore } from "@/stores/guests";
import { useToast } from "@/composables/useToast";
import AdminHeader from "@/components/admin/AdminHeader.vue";
import AdminBreadcrumbs from "@/components/admin/AdminBreadcrumbs.vue";
import GuestForm from "@/components/admin/guests/GuestForm.vue";
import type { Guest } from "@/types/guest";

const { addToast } = useToast();
const router = useRouter();
const route = useRoute();
const guestsStore = useGuestsStore();

const guest = ref<Guest | null>(null);

onMounted(async () => {
  const code = route.params.code as string;
  try {
    const foundGuest = await guestsStore.findGuestByCode(code);

    if (!foundGuest) {
      router.push("/admin/guests");
      return;
    }

    guest.value = foundGuest;
  } catch (e) {
    console.error(e);
    addToast("Ocurrió un error al cargar el invitado", "error");
  }
});

const handleSubmit = () => {
  addToast("Invitado actualizado correctamente", "success");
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
        <div class="mb-6">
          <AdminBreadcrumbs />
        </div>

        <div
          class="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-accent-100"
        >
          <h2 class="text-2xl font-script text-accent-600 mb-6">
            Editar Invitado
          </h2>

          <GuestForm
            v-if="guest"
            :guest="guest"
            :is-edit="true"
            @submit="handleSubmit"
            @cancel="handleCancel"
          />
        </div>
      </div>
    </main>
  </div>
</template>
