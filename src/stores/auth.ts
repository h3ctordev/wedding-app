import { defineStore } from "pinia";
import { ref } from "vue";
import { api } from "@/utils/api"; // Asegúrate de importar tu cliente API

interface User {
  username: string;
}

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
        user.value = { username };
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
