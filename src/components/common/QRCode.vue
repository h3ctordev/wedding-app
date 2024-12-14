<template>
  <div class="qr-code" :style="style">
    <img
      :src="qrCodeUrl"
      :alt="alt"
      class="w-full h-full"
      loading="lazy"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  value: string
  size?: number
  margin?: number
  alt?: string
}>(), {
  size: 128,
  margin: 0,
  alt: 'QR Code'
})

const qrCodeUrl = computed(() => {
  const params = new URLSearchParams({
    cht: 'qr',
    chs: `${props.size}x${props.size}`,
    chl: props.value,
    chld: `M|${props.margin}`
  })
  
  return `https://chart.googleapis.com/chart?${params.toString()}`
})

const style = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`
}))
</script>