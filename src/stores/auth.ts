import { defineStore } from "pinia";
import { ref } from "vue";
import ApiClient from "@/utils/api"; // Importa tu cliente API

interface User {
  username: string;
}

const api = new ApiClient({ baseURL: import.meta.env.VITE_API_URL as string }); // Configura la URL base de tu API

export const useAuthStore = defineStore("auth", () => {
  const isAuthenticated = ref(false);
  const user = ref<User | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const login = async (username: string, password: string) => {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await api.post<{ token: string }>("/admins/login", {
        username,
        password,
      });

      if (response.data.token) {
        isAuthenticated.value = true;
        // Guardar el token en el almacenamiento local o en una cookie
        localStorage.setItem("authToken", response.data.token);
        return true;
      }

      error.value = "Invalid credentials";
      return false;
    } catch (err) {
      error.value = "Login error";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const logout = () => {
    isAuthenticated.value = false;
    user.value = null;
    // Eliminar el token del almacenamiento local o de la cookie
    localStorage.removeItem("authToken");
  };

  return {
    // State
    isAuthenticated,
    user,
    isLoading,
    error,

    // Actions
    login,
    logout,
  };
});
