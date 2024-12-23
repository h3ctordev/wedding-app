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
              <Button @click="openGiftList" variant="primary" fullWidth>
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

              <Button @click="shareGiftList" variant="outline" fullWidth>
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
          class="bg-white/80 backdrop-blur-sm rounded-2xl py-5 px-8 border border-accent-100 text-center md:w-2/3 mx-auto"
        >
          <div class="mb-2">
            <div class="flex items-center align-middle justify-between mb-2">
              <svg
                class="w-8 h-8 mx-3 text-accent-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
              <h4 class="text-xl font-serif mt-4 mb-2">
                Transferencia Bancaria
              </h4>
              <button
                @click="onExpandBankDetails"
                class="text-accent-400 hover:text-accent-500 ring-0 focus:ring-1 hover:right-1 ring-accent-700 rounded-full p-1 border border-accent-400"
              >
                <svg
                  v-if="expandBankDetails"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-compact-down"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M4 11l8 3l8 -3" />
                </svg>
                <svg
                  v-if="!expandBankDetails"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-compact-up"
                >
                  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                  <path d="M4 13l8 -3l8 3" />
                </svg>
              </button>
            </div>
            <hr class="mb-1" />
            <p class="text-gray-600 mb-1">
              Si prefieres hacer una transferencia, revisa los datos bancarios
            </p>
            <hr class="mb-6" />

            <div class="space-y-4" v-if="expandBankDetails">
              <Button @click="showBankDetails" variant="primary" fullWidth>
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
                    d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Ver Datos Bancarios
              </Button>

              <Button @click="copyBankDetails" variant="outline" fullWidth>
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
                    d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
                  />
                </svg>
                Copiar Datos
              </Button>
            </div>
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
