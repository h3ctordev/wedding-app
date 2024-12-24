import axios from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  AxiosResponseHeaders,
} from "axios";
import { useToast } from "@/composables/useToast";
import { useAuthStore } from "@/stores/auth"; // Importa el store de autenticación
import router from "@/router";

interface ApiConfig {
  baseURL: string;
  headers?: AxiosResponseHeaders;
  timeout?: number;
}

interface ApiResponse<T = any> {
  data: T;
  status: number;
  headers: Record<string, string | number | boolean>;
}

interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

class ApiClient {
  private axiosInstance: AxiosInstance;
  private addToast: (
    message: string,
    type?: "success" | "error" | "info",
    duration?: number
  ) => void;

  constructor(config: ApiConfig) {
    this.axiosInstance = axios.create({
      baseURL: config?.baseURL || import.meta.env.VITE_API_URL,
      timeout: config?.timeout || import.meta.env?.VITE_API_TIMEOUT || 30000,
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
    });
    const { addToast } = useToast();
    this.addToast = addToast;

    // Interceptor para agregar el token de autenticación a cada solicitud
    this.axiosInstance.interceptors.request.use((config) => {
      const token = localStorage.getItem("authToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  private async handleResponse<T>(
    response: AxiosResponse<T>
  ): Promise<ApiResponse<T>> {
    return {
      data: response.data,
      status: response.status,
      headers: response.headers as Record<string, string | number | boolean>,
    };
  }

  private async handleError(error: any): Promise<ApiError> {
    const response = error.response || {};
    const errorData = response.data || {
      message: "An unexpected error occurred",
    };

    const apiError: ApiError = {
      message: errorData.message || "An unexpected error occurred",
      status: response.status,
    };

    // Show error toast
    this.addToast(apiError.message, "error");

    // Si el token ha expirado, realizar logout
    if (apiError.message === "Token expired" && apiError.status === 401) {
      console.error("Token expired, logging out");
      const authStore = useAuthStore();
      authStore.logout();
    }

    return apiError;
  }

  public async get<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.get<T>(url, config);
      return this.handleResponse(response);
    } catch (error) {
      console.error("Error in get request", error);
      throw await this.handleError(error);
    }
  }

  public async post<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.post<T>(url, data, config);
      return this.handleResponse(response);
    } catch (error) {
      console.debug("Error in post request", error);
      throw await this.handleError(error);
    }
  }

  public async put<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.put<T>(url, data, config);
      return this.handleResponse(response);
    } catch (error) {
      console.debug("Error in put request", error);
      throw await this.handleError(error);
    }
  }

  public async patch<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.patch<T>(url, data, config);
      return this.handleResponse(response);
    } catch (error) {
      console.debug("Error in patch request", error);
      throw await this.handleError(error);
    }
  }

  public async delete<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.axiosInstance.delete<T>(url, config);
      return this.handleResponse(response);
    } catch (error) {
      console.debug("Error in delete request", error);
      throw await this.handleError(error);
    }
  }
}

export default ApiClient;
