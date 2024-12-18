<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import Button from "@/components/common/Button.vue";
import { useToast } from "@/composables/useToast";

const router = useRouter();
const authStore = useAuthStore();
const { addToast } = useToast();

const username = ref("");
const password = ref("");
const showPassword = ref(false);
const isLoading = ref(false);

const handleLogin = async () => {
  isLoading.value = true;

  try {
    const success = await authStore.login(username.value, password.value);

    if (success) {
      router.push("/admin/dashboard");
      addToast("Inicio de sesión exitoso", "success");
    } else {
      addToast("Credenciales inválidas", "error");
    }
  } catch (e) {
    console.error(e);
    addToast("Error al iniciar sesión", "error");
  } finally {
    isLoading.value = false;
  }
};

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};
</script>

<template>
  <div class="min-h-screen bg-background flex items-center justify-center px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <h2 class="text-4xl font-script text-accent-600">
          Panel de Administración
        </h2>
        <p class="mt-2 text-gray-600 font-serif">
          Ingresa tus credenciales para continuar
        </p>
      </div>

      <div
        class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-accent-100"
      >
        <form @submit.prevent="handleLogin" class="space-y-6">
          <!-- Username Field -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Usuario
            </label>
            <input
              v-model="username"
              type="text"
              required
              class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300 transition-colors"
              :disabled="isLoading"
            />
          </div>

          <!-- Password Field -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <div class="relative">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="w-full px-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-accent-200 focus:border-accent-300 transition-colors pr-10"
                :disabled="isLoading"
              />
              <button
                type="button"
                class="absolute inset-y-0 right-0 pr-3 flex items-center"
                @click="togglePasswordVisibility"
              >
                <svg
                  class="h-5 w-5 text-gray-400 hover:text-accent-500 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    v-if="showPassword"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                  <path
                    v-else
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    v-if="!showPassword"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </button>
            </div>
          </div>

          <Button
            type="submit"
            :loading="isLoading"
            variant="primary"
            fullWidth
          >
            Iniciar sesión
          </Button>
        </form>
      </div>
    </div>
  </div>
</template>
