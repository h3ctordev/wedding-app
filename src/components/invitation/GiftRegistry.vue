<template>
  <section class="py-16 bg-background">
    <div class="max-w-4xl mx-auto px-4">
      <h2 class="text-3xl font-script text-center mb-12">Mesa de Regalos</h2>

      <!-- Gift Registry Options -->
      <div class="grid gap-8 md:grid-cols-1 mb-12">
        <!-- Gift List -->
        <div
          class="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-accent-100 text-center md:w-2/3 mx-auto"
        >
          <div class="mb-6">
            <svg
              class="w-12 h-12 mx-auto text-accent-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
              />
            </svg>

            <h3 class="text-xl font-serif mt-4 mb-2">Lista de Regalos</h3>
            <p class="text-gray-600 mb-6">
              Encuentra el regalo perfecto para nosotros
            </p>

            <div class="space-y-4">
              <Button
                @click="openGiftList"
                variant="primary"
                fullWidth
                size="lg"
              >
                <svg
                  class="w-5 h-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Ver Lista de Regalos
              </Button>

              <Button
                @click="shareGiftList"
                variant="outline"
                fullWidth
                size="lg"
              >
                <svg
                  class="w-5 h-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
                Compartir Lista
              </Button>
            </div>
          </div>
        </div>

        <!-- Bank Transfer -->
        <div
          class="bg-white/30 backdrop-blur-sm rounded-2xl py-5 px-8 border border-accent-100 text-center md:w-2/4 mx-auto"
        >
          <div class="mb-2">
            <div class="flex items-center align-middle justify-center mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="icon icon-tabler icons-tabler-outline icon-tabler-cash-banknote text-accent-400 mt-2"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                <path
                  d="M3 6m0 2a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"
                />
                <path d="M18 12l.01 0" />
                <path d="M6 12l.01 0" />
              </svg>
              <h4 class="text-xl font-serif mt-4 mb-2 mx-3">
                Transferencia Bancaria
              </h4>
            </div>
            <p class="text-gray-500 mb-1">
              Si prefieres hacer una transferencia, revisa los datos bancarios
            </p>
          </div>
          <div class="space-y-4">
            <Button
              @click="showBankDetails"
              variant="outline"
              size="xs"
              fullWidth
              class="p-1"
            >
              <svg
                v-if="!showingBankDetails"
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="icon icon-tabler icons-tabler-outline icon-tabler-eye-dollar"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                <path
                  d="M13.193 17.924c-.39 .05 -.788 .076 -1.193 .076c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.005 0 5.592 1.394 7.761 4.181"
                />
                <path
                  d="M21 15h-2.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3h-2.5"
                />
                <path d="M19 21v1m0 -8v1" />
              </svg>
              <svg
                v-if="showingBankDetails"
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="icon icon-tabler icons-tabler-outline icon-tabler-eye-off"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" />
                <path
                  d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"
                />
                <path d="M3 3l18 18" />
              </svg>
              <span class="ml-2">
                {{ showingBankDetails ? "Ocultar Datos" : "Mostrar Datos" }}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>

    <!-- Bank Details Modal -->
    <BankDetailsModal
      v-if="showingBankDetails"
      :bank-info="bankInfo"
      @close="showingBankDetails = false"
    />
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Button from "../common/Button.vue";
import QRCode from "../common/QRCode.vue";
import BankDetailsModal from "./BankDetailsModal.vue";
import { copyToClipboard } from "@/utils/clipboard";

const props = defineProps<{
  bankInfo: {
    bankName: string;
    accountHolder: string;
    rut: string;
    accountType: string;
    accountNumber: string;
  };
  giftListUrl: string;
}>();

const showingBankDetails = ref(false);
const expandBankDetails = ref(false);
const onExpandBankDetails = () => {
  expandBankDetails.value = !expandBankDetails.value;
};

const openGiftList = () => {
  window.open(props.giftListUrl, "_blank");
};

const shareGiftList = async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Lista de Regalos - Cony & Tito",
        text: "¡Mira nuestra lista de regalos!",
        url: props.giftListUrl,
      });
    } catch (error) {
      console.error("Error sharing:", error);
    }
  } else {
    copyToClipboard(props.giftListUrl);
  }
};

const showBankDetails = () => {
  showingBankDetails.value = true;
};

const copyBankDetails = () => {
  const details = `
    Banco: ${props.bankInfo.bankName}
    Titular: ${props.bankInfo.accountHolder}
    RUT: ${props.bankInfo.rut}
    Tipo de Cuenta: ${props.bankInfo.accountType}
    Número de Cuenta: ${props.bankInfo.accountNumber}
  `.trim();

  copyToClipboard(details);
};
</script>
