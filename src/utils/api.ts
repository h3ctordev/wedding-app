import { useToast } from "@/composables/useToast";

interface ApiConfig {
  baseURL: string;
  headers?: Record<string, string>;
  timeout?: number;
}

interface ApiResponse<T = any> {
  data: T;
  status: number;
  headers: Record<string, string>;
}

interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

class ApiClient {
  private config: ApiConfig;
  private addToast: (
    message: string,
    type?: "success" | "error" | "info",
    duration?: number
  ) => void;

  constructor(config: ApiConfig) {
    this.config = {
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
      ...config,
    };
    const { addToast } = useToast();
    this.addToast = addToast;
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    if (!response.ok) {
      throw await this.handleError(response);
    }

    const data = await response.json();

    return {
      data,
      status: response.status,
      headers: Object.fromEntries(response.headers.entries()),
    };
  }

  private async handleError(response: Response): Promise<ApiError> {
    let errorData: any;

    try {
      errorData = await response.json();
    } catch {
      errorData = {
        message: "An unexpected error occurred",
      };
    }

    const error: ApiError = {
      message: errorData.message || "An unexpected error occurred",
      status: response.status,
      code: errorData.code,
    };

    // Show error toast
    this.addToast(error.message, "error");

    return error;
  }

  private getFullUrl(endpoint: string): string {
    return `${this.config.baseURL}${endpoint}`;
  }

  private async fetchWithTimeout(
    url: string,
    options: RequestInit
  ): Promise<Response> {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), this.config.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(id);
      return response;
    } catch (error) {
      clearTimeout(id);
      throw error;
    }
  }

  async get<T = any>(
    endpoint: string,
    params?: Record<string, string>
  ): Promise<ApiResponse<T>> {
    const url = new URL(this.getFullUrl(endpoint));
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await this.fetchWithTimeout(url.toString(), {
      method: "GET",
      headers: this.config.headers,
    });

    return this.handleResponse<T>(response);
  }

  async post<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const response = await this.fetchWithTimeout(this.getFullUrl(endpoint), {
      method: "POST",
      headers: this.config.headers,
      body: data ? JSON.stringify(data) : undefined,
    });

    return this.handleResponse<T>(response);
  }

  async put<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const response = await this.fetchWithTimeout(this.getFullUrl(endpoint), {
      method: "PUT",
      headers: this.config.headers,
      body: data ? JSON.stringify(data) : undefined,
    });

    return this.handleResponse<T>(response);
  }

  async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    const response = await this.fetchWithTimeout(this.getFullUrl(endpoint), {
      method: "DELETE",
      headers: this.config.headers,
    });

    return this.handleResponse<T>(response);
  }

  async patch<T = any>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const response = await this.fetchWithTimeout(this.getFullUrl(endpoint), {
      method: "PATCH",
      headers: this.config.headers,
      body: data ? JSON.stringify(data) : undefined,
    });

    return this.handleResponse<T>(response);
  }
}

const Authorization = localStorage.getItem("authToken")
  ? `Bearer ${localStorage.getItem("authToken")}`
  : null;

// Create and export a default instance
export const api = new ApiClient({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  ...(Authorization && { headers: { Authorization } }),
});

// Export the class for custom instances
export { ApiClient };

// Export types
export type { ApiConfig, ApiResponse, ApiError };
