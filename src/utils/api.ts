import axios from "axios";
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { useToast } from "@/composables/useToast";
import type { ApiConfig, ApiResponse, ApiError } from "@/types/api";

class ApiClient {
  private axiosInstance: AxiosInstance;
  private addToast: (
    message: string,
    type?: "success" | "error" | "info",
    duration?: number
  ) => void;

  constructor(config: ApiConfig) {
    this.axiosInstance = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
    });
    const { addToast } = useToast();
    this.addToast = addToast;
  }

  private async handleResponse<T>(
    response: AxiosResponse<T>
  ): Promise<ApiResponse<T>> {
    return {
      data: response.data,
      status: response.status,
      headers: response.headers,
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
      code: errorData.code,
    };

    // Show error toast
    this.addToast(apiError.message, "error");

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
      throw await this.handleError(error);
    }
  }
}

export default ApiClient;
