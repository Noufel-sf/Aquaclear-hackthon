import { APP_CONFIG } from '../../constants/config';

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
}

/**
 * Clean HTTP client boundary prepared for future backend integration.
 * When `APP_CONFIG.isDemoMode` is true, domain services return simulated data
 * instead of issuing live network requests.
 */
export class ApiClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string = APP_CONFIG.apiBaseUrl) {
    this.baseUrl = baseUrl;
  }

  async request<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      method: options.method ?? 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`API request failed (${response.status}): ${endpoint}`);
    }

    return (await response.json()) as T;
  }
}

export const apiClient = new ApiClient();
