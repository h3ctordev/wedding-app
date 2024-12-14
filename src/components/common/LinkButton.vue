<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  href?: string
  to?: string | Record<string, any>
  external?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  fullWidth: false,
  external: false
})

const classes = computed(() => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-full shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent-400 to-accent-500 text-white hover:from-accent-500 hover:to-accent-600 focus:ring-accent-400',
    secondary: 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300 focus:ring-gray-300',
    outline: 'border border-accent-200 text-accent-700 hover:bg-accent-50 focus:ring-accent-400'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }
  
  return [
    baseClasses,
    variants[props.variant],
    sizes[props.size],
    props.fullWidth ? 'w-full' : '',
    'transform hover:scale-[1.02]'
  ].join(' ')
})
</script>

<template>
  <component
    :is="to ? 'router-link' : 'a'"
    :to="to"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <slot />
  </component>
</template>