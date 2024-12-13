<script setup lang="ts">
defineProps<{
  dressCode: {
    women: string
    men: string
  }
}>()
</script>

<template>
  <section class="py-16 bg-backgorund relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-4">
      <h2 class="text-3xl font-script text-center mb-12">Código de Vestimenta</h2>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- Ladies -->
        <div class="bg-gradient-to-br from-white to-pink-50 p-8 rounded-2xl shadow-sm border border-pink-100">
          <div class="flex items-center justify-center mb-6">
            <svg class="w-10 h-10 text-pink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 15.5458C20.4771 15.5458 19.9542 15.6972 19.4313 16C18.3854 16.6056 17.3396 17.2113 16.2938 17.8169C15.2479 18.4225 14.2021 19.0282 13.1563 19.6338C12.1104 20.2394 11.0646 20.8451 10.0188 21.4507C9.49583 21.7535 8.97292 21.9049 8.45 21.9049C7.92708 21.9049 7.40417 21.7535 6.88125 21.4507C5.83542 20.8451 4.78958 20.2394 3.74375 19.6338C2.69792 19.0282 1.65208 18.4225 0.606248 17.8169C0.0833316 17.5141 -0.177082 17.0599 -0.177082 16.4542C-0.177082 15.8486 0.0833316 15.3944 0.606248 15.0916L19.4313 4.33803C19.9542 4.03521 20.4771 3.88381 21 3.88381C21.5229 3.88381 22.0458 4.03521 22.5688 4.33803L41.3938 15.0916C41.9167 15.3944 42.1771 15.8486 42.1771 16.4542C42.1771 17.0599 41.9167 17.5141 41.3938 17.8169C40.3479 18.4225 39.3021 19.0282 38.2563 19.6338C37.2104 20.2394 36.1646 20.8451 35.1188 21.4507C34.5958 21.7535 34.0729 21.9049 33.55 21.9049C33.0271 21.9049 32.5042 21.7535 31.9813 21.4507C30.9354 20.8451 29.8896 20.2394 28.8438 19.6338C27.7979 19.0282 26.7521 18.4225 25.7063 17.8169C24.6604 17.2113 23.6146 16.6056 22.5688 16C22.0458 15.6972 21.5229 15.5458 21 15.5458Z" stroke-width="1.5"/>
            </svg>
          </div>
          <h3 class="text-2xl font-script text-center mb-4 text-pink-600">Damas</h3>
          <p class="text-gray-600 text-center font-serif leading-relaxed">{{ dressCode.women }}</p>
        </div>

        <!-- Gentlemen -->
        <div class="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-sm border border-blue-100">
          <div class="flex items-center justify-center mb-6">
            <svg class="w-10 h-10 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M20.384 19.368L16 21.056V16l-4-3-4 3v5.056l-4.384-1.688A1.5 1.5 0 012 17.5V5a1.5 1.5 0 011.5-1.5h17A1.5 1.5 0 0122 5v12.5a1.5 1.5 0 01-1.616 1.868z" stroke-width="1.5"/>
            </svg>
          </div>
          <h3 class="text-2xl font-script text-center mb-4 text-blue-600">Caballeros</h3>
          <p class="text-gray-600 text-center font-serif leading-relaxed">{{ dressCode.men }}</p>
        </div>
      </div>

      <!-- Color Palette -->
      <div class="mt-12">
        <h4 class="text-center text-gray-500 font-serif mb-6">Paleta de Colores Sugerida</h4>
        <div class="flex justify-center gap-4">
          <div class="w-16 h-16 rounded-full bg-[#E5EDE5] border-4 border-white shadow-sm"></div>
          <div class="w-16 h-16 rounded-full bg-[#D4C7BE] border-4 border-white shadow-sm"></div>
          <div class="w-16 h-16 rounded-full bg-[#8B6F5C] border-4 border-white shadow-sm"></div>
          <div class="w-16 h-16 rounded-full bg-[#E6E6E6] border-4 border-white shadow-sm"></div>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div class="absolute top-0 left-0 w-40 h-40 opacity-5 transform -translate-x-1/2 -translate-y-1/2">
      <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
    </div>
    <div class="absolute bottom-0 right-0 w-40 h-40 opacity-5 transform translate-x-1/2 translate-y-1/2 rotate-180">
      <img src="/images/floral-corner-1.svg" alt="" class="w-full h-full" />
    </div>
  </section>
</template>

<style scoped>
.font-script {
  font-family: 'Great Vibes', cursive;
}
</style>