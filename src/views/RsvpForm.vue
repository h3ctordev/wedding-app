<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useGuestsStore } from "@/stores/guests";
import type { Guest } from "@/types/guest";
import RsvpFormComponent from "@/components/rsvp/RsvpForm.vue";
import RsvpSuccess from "@/components/rsvp/RsvpSuccess.vue";
import Button from "@/components/common/Button.vue";
import LinkButton from "@/components/common/LinkButton.vue";

const router = useRouter();
const route = useRoute();
const guestsStore = useGuestsStore();

const guestInfo = ref<Guest | null>(null);
const isSubmitting = ref(false);
const submitted = ref(false);
const formData = ref<any>(null);

onMounted(async () => {
  const code = route.params.code as string;
  const guest = await guestsStore.findGuestByCode(code);

  if (!guest) {
    router.push("/codigo");
    return;
  }

  guestInfo.value = guest;
});

const handleSubmit = async (data: any) => {
  if (!guestInfo.value) return;

  isSubmitting.value = true;
  formData.value = data;
  try {
    const status = data.willAttend ? "confirmed" : "declined";
    await guestsStore.updateGuestRsvp(guestInfo.value.code, {
      status,
      hasCompanion: data.hasCompanion,
      companionName: data.hasCompanion ? data.companionName : "",
      dietaryRestrictions: data.dietaryRestrictions,
      additionalNotes: data.additionalNotes,
    });

    submitted.value = true;
  } catch (error) {
    console.error("Error submitting form:", error);
  } finally {
    isSubmitting.value = false;
  }
};

const returnToInvitation = () => {
  router.push(`/invitacion/${route.params.code}`);
};
</script>

<template>
  <div v-if="guestInfo" class="min-h-screen bg-background py-12 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Return Button -->
      <Button
        @click="returnToInvitation"
        variant="outline"
        size="sm"
        class="mb-6"
      >
        <svg
          class="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Volver a la invitación
      </Button>

      <div class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <template v-if="!submitted">
          <h2 class="text-4xl font-script text-center mb-2">
            Confirma tu Asistencia
          </h2>
          <p class="text-center text-gray-600 mb-8 font-serif italic">
            Tu presencia hará este día aún más especial
          </p>

          <RsvpFormComponent :guest="guestInfo" @submit="handleSubmit" />
        </template>

        <RsvpSuccess v-else :will-attend="formData.willAttend" />
      </div>
    </div>
  </div>
</template>
