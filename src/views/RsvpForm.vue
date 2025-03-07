<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useGuestsStore } from "@/stores/guests";
import { useWeddingStore } from "@/stores/wedding";
import type { Guest } from "@/types/guest";
import RsvpFormComponent from "@/components/rsvp/RsvpForm.vue";
import RsvpSuccess from "@/components/rsvp/RsvpSuccess.vue";
import Button from "@/components/common/Button.vue";
import { add } from "date-fns";
// import LinkButton from "@/components/common/LinkButton.vue";

const router = useRouter();
const route = useRoute();
const guestsStore = useGuestsStore();
const weddingStore = useWeddingStore();

const guestInfo = ref<Guest | null>(null);
const isSubmitting = ref(false);
const submitted = ref(false);
const formData = ref<any>(null);

onMounted(async () => {
  const code = route.params.code as string;
  const guest = await guestsStore.findGuestByCode(code);
  await weddingStore.fetchWeddingData();
  if (!guest) {
    router.push("/codigo");
    return;
  }

  guestInfo.value = guest;
});

const isMoreThan20Days = computed(() => {
  if (!guestInfo.value) return false;

  const today = new Date();

  return (
    weddingStore.eventDate &&
    today >
      add(weddingStore.eventDate, {
        days: -Number(import.meta.env.VITE_RSVP_DEADLINE || 20),
      })
  );
});

const confirmedGuest = computed(() => {
  return guestInfo.value?.status === "confirmed";
});

// const declinedGuest = computed(() => {
//   return guestInfo.value?.status === "declined";
// });

const pendingGuest = computed(() => {
  return guestInfo.value?.status === "pending";
});

const isPermittedToEdit = computed(() => {
  return guestInfo.value?.status !== "declined" && !isMoreThan20Days.value;
});

const handleSubmit = async (data: any) => {
  if (!guestInfo.value) return;

  isSubmitting.value = true;
  formData.value = data;

  try {
    const status = data.willAttend ? "confirmed" : "declined";
    await guestsStore.updateGuestRsvp(guestInfo.value.code, {
      ...data,
      status,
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
const guestName = computed(() => {
  return guestInfo.value?.name.split(" ")[0] || "Estimado/a";
});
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

      <div
        class="bg-white rounded-2xl shadow-xl px-6 py-8 border border-gray-100"
      >
        <template v-if="!submitted">
          <h2 class="text-4xl font-script text-center mb-2">
            Confirma tu Asistencia
          </h2>
          <p
            v-if="isPermittedToEdit && pendingGuest"
            class="text-center text-gray-600 font-serif italic text-lg mb-4"
          >
            Hola! <strong> {{ guestName }} </strong>
            Por favor, confirma tu asistencia. Tu presencia hará este día aún
            más especial
          </p>
          <p
            v-else-if="isPermittedToEdit && confirmedGuest"
            class="text-center text-gray-600 mb-8 font-serif italic text-md"
          >
            Hola! <strong> {{ guestName }} </strong>
            <u> Ya nos confirmate tu asistencia.</u> pero puedes actualizar los
            datos si necesitas. <br />
            ¡Gracias por acompañarnos!
          </p>

          <p
            v-else
            class="text-center text-gray-600 mb-8 font-serif italic text-md"
          >
            Hola! <strong> {{ guestInfo.name }} </strong> Lo sentimos que no
            puedas acompañarnos. <br />
            ¡Gracias por Responder!
          </p>

          <template v-if="!guestInfo.allowedCompanion">
            <label
              class="block text-gray-800 font-medium mb-6 text-center text-lg md:text-lg"
            >
              <hr />
              Recuerda que esta invitación es solo para ti.
              <hr />
            </label>
          </template>
          <RsvpFormComponent
            :guest="guestInfo"
            :permitted-edit="isPermittedToEdit"
            @submit="handleSubmit"
          />
        </template>

        <RsvpSuccess v-else :will-attend="formData.willAttend" />
      </div>
    </div>
  </div>
</template>
