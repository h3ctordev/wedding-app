<script setup lang="ts">
const props = defineProps<{
  registries: Array<{
    name: string
    url: string
    logo: string
  }>
  bankInfo?: {
    bankName: string
    accountHolder: string
    accountNumber: string
    clabe: string
  }
}>()
</script>

<template>
  <section class="py-16 bg-background">
    <div class="max-w-4xl mx-auto px-4">
      <h2 class="text-3xl font-playfair text-center mb-12">Mesa de Regalos</h2>

      <!-- Gift Registries -->
      <div class="grid gap-6 md:grid-cols-2 mb-12">
        <a
          v-for="registry in registries"
          :key="registry.name"
          :href="registry.url"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-gray-50 p-6 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <img
            :src="registry.logo"
            :alt="registry.name"
            class="h-12 object-contain"
          />
        </a>
      </div>

      <!-- Bank Information -->
      <div v-if="bankInfo" class="bg-gray-50 p-6 rounded-lg">
        <div class="flex items-center mb-6">
          <svg class="h-6 w-6 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <h3 class="text-xl font-medium">Datos Bancarios</h3>
        </div>

        <div class="space-y-3 text-gray-600">
          <p><span class="font-medium">Banco:</span> {{ bankInfo.bankName }}</p>
          <p><span class="font-medium">Titular:</span> {{ bankInfo.accountHolder }}</p>
          <p><span class="font-medium">Número de cuenta:</span> {{ bankInfo.accountNumber }}</p>
          <p><span class="font-medium">CLABE:</span> {{ bankInfo.clabe }}</p>
        </div>
      </div>
    </div>
  </section>
</template>