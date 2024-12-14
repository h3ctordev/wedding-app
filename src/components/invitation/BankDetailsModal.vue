<template>
  <div class="fixed inset-0 z-50 overflow-y-auto pt-16" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex min-h-screen items-end justify-center p-4 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>

      <!-- Modal panel -->
      <div class="relative inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-100 sm:mx-0 sm:h-10 sm:w-10">
              <svg class="h-6 w-6 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
              <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                Datos Bancarios
              </h3>
              <div class="mt-4 space-y-3">
                <div>
                  <p class="text-sm text-gray-500">Banco</p>
                  <p class="font-medium">{{ bankInfo.bankName }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Titular</p>
                  <p class="font-medium">{{ bankInfo.accountHolder }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">RUT</p>
                  <p class="font-medium">{{ bankInfo.rut }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Tipo de Cuenta</p>
                  <p class="font-medium">{{ bankInfo.accountType }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Número de Cuenta</p>
                  <p class="font-medium">{{ bankInfo.accountNumber }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <Button
            @click="$emit('close')"
            variant="primary"
            size="sm"
            class="w-full sm:w-auto sm:ml-3"
          >
            Cerrar
          </Button>
          <Button
            @click="copyAll"
            variant="outline"
            size="sm"
            class="mt-3 sm:mt-0 w-full sm:w-auto"
          >
            Copiar Todos los Datos
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from '../common/Button.vue'
import { copyToClipboard } from '@/utils/clipboard'

const props = defineProps<{
  bankInfo: {
    bankName: string
    accountHolder: string
    rut: string
    accountType: string
    accountNumber: string
  }
}>()

defineEmits<{
  (e: 'close'): void
}>()

const copyAll = () => {
  const details = `
    Banco: ${props.bankInfo.bankName}
    Titular: ${props.bankInfo.accountHolder}
    RUT: ${props.bankInfo.rut}
    Tipo de Cuenta: ${props.bankInfo.accountType}
    Número de Cuenta: ${props.bankInfo.accountNumber}
  `.trim()
  
  copyToClipboard(details)
}
</script>