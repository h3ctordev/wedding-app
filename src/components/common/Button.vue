<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "outline";
    size?: "xs" | "sm" | "md" | "lg";
    fullWidth?: boolean;
    disabled?: boolean;
    loading?: boolean;
    type?: "button" | "submit" | "reset";
  }>(),
  {
    variant: "primary",
    size: "md",
    fullWidth: false,
    disabled: false,
    loading: false,
    type: "button",
  }
);

const classes = computed(() => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-full shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-400 to-accent-500 text-white hover:from-accent-500 hover:to-accent-600 focus:ring-accent-400",
    secondary:
      "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300 focus:ring-gray-300",
    outline:
      "border border-accent-200 text-accent-700 hover:bg-accent-50 focus:ring-accent-400",
  };

  const sizes = {
    xs: "px-2 py-1 text-sm",
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return [
    baseClasses,
    variants[props.variant],
    sizes[props.size],
    props.fullWidth ? "w-full" : "",
    props.disabled
      ? "opacity-50 cursor-not-allowed"
      : "transform hover:scale-[1.02]",
  ].join(" ");
});
</script>

<template>
  <button :type="type" :disabled="disabled || loading" :class="classes">
    <template v-if="loading">
      <svg
        class="animate-spin -ml-1 mr-2 h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
        />
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      <span>Cargando...</span>
    </template>
    <slot v-else />
  </button>
</template>
