export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = "ApiError";
  }
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = "https://openlibrary.org") {
    this.baseUrl = baseUrl;
  }

  private buildUrl(endpoint: string, params?: Record<string, string | number | boolean>): string {
    const url = new URL(`${this.baseUrl}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: Record<string, string> = {
      ...options?.headers as Record<string, string>,
    };
    
    if (options?.method && options.method !== "GET") {
      headers["Content-type"] = "application/json";
    }
    
    const config: RequestInit = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        try {
          const errorData = await response.json();
          if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch {
          
        }
        throw new ApiError(response.status, errorMessage);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new ApiError(
          0,
          "Network error: Unable to connect to the server. Please check your internet connection."
        );
      }
      
      throw new ApiError(
        0,
        `Network error: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  }

  async get<T>(endpoint: string, params?: Record<string, string | number | boolean>): Promise<T> {
    const url = params ? this.buildUrl(endpoint, params) : `${this.baseUrl}${endpoint}`;

    return this.request<T>(url.replace(this.baseUrl, ""), {
      method: "GET",
    });
  }
}

export const apiClient = new ApiClient();
