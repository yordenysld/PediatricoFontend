import type { HttpClient } from '@type/HttpCliente/http-client';
import type { AxiosInstance, AxiosResponse, AxiosRequestConfig } from 'axios';

import axios from 'axios';

import { CONFIG } from 'src/config-global';

export  class ApiClient implements HttpClient {
  private readonly axiosInstance: AxiosInstance;

  /**
   * A handler function that is responsible for refreshing the access token.
   * This function is typically invoked when a 401 Unauthorized error occurs and a new token is needed.
   *
   * The handler should return a Promise that resolves to a new access token (string) or null if no new token is available.
   *
   * @type {(() => Promise<string | null>) | null}
   * @default null - Initially, no handler is set. It should be configured using `setRefreshTokenHandler()` before it can be used.
   */
  private refreshTokenHandler: (() => Promise<string | null>) | null = null;

  constructor(baseURL: string) {
    this.axiosInstance = axios.create({ baseURL });

    /**
     * Axios response interceptor that handles 401 Unauthorized errors by attempting
     * to refresh the access token and retrying the failed request up to a maximum number of retries.
     *
     * If a 401 error occurs and the request hasn't been retried yet, this interceptor will:
     * 1. Check if the request has already been retried, and if not, it will attempt to refresh the token.
     * 2. Use the `refreshTokenHandler` method (if defined) to get a new access token.
     * 3. Retry the original request with the new token if the token refresh is successful.
     * 4. If the token refresh fails or the retry limit is exceeded, it will reject the error and stop retrying.
     *
     * @param {AxiosResponse} response - The successful response object, which is returned as is if no error occurs.
     * @param {AxiosError} error - The error object returned from the failed request.
     * @returns {Promise<any>} - Returns a promise that resolves with the retry request if the token refresh succeeds,
     * or rejects the original error if the refresh fails or the retry count exceeds the maximum.
     *
     * @throws {AxiosError} - If the token refresh fails or the retry limit is reached, the original error is rejected.
     */
    this.axiosInstance.interceptors.request.use((query)=>{
      if(!this.axiosInstance.defaults.headers.common.Authorization)
      if(localStorage.getItem("token")){
        this.axiosInstance.defaults.headers.common.Authorization = `Bearer ${localStorage.getItem("token")}`;
        query.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
      }
      return query;
    });

    this.axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        const MAX_RETRIES = 2;

        // Verifies if the error is a 401 and the request has not been retried yet
        if (
          (error.response?.status === 401 || error.error === 'Unauthorized') &&
          !originalRequest?._retry
        ) {
          originalRequest._retryCount = (originalRequest?._retryCount || 0) + 1;

          if (originalRequest._retryCount > MAX_RETRIES) {
            return Promise.reject(error);
          }

          originalRequest._retry = true;

          if (this.refreshTokenHandler) {
            try {
              const newToken = await this.refreshTokenHandler();

              if (newToken) {
                this.setToken(newToken);
                return await this.axiosInstance(originalRequest);
              }
            } catch (tokenError) {
              console.error('Token refresh failed:', tokenError);
              return Promise.reject(error);
            }
          }
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Sets the refresh token handler function for the API client.
   * This function will be used to retrieve a new access token when needed, typically during a 401 Unauthorized error.
   *
   * @param handler - A function that returns a Promise resolving to a new access token (string) or null if no new token is available.
   */
  setRefreshTokenHandler(handler: () => Promise<string | null>) {
    this.refreshTokenHandler = handler;
  }

  setToken(token: string | null) {
    if (token) {
      localStorage.setItem("token",token);
      this.axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete this.axiosInstance.defaults.headers.common.Authorization;
    }
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.get<T>(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.post<T>(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.put<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.axiosInstance.delete<T>(url, config);
    return response.data;
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>{
    const response = await this.axiosInstance.patch<T>(url, data, config);
    return response.data;
  }

  async head<T>(
    url: string,
    config?: AxiosRequestConfig<any> | undefined
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.head<T>(url, config);
  }
}

export const apiClient = new ApiClient(CONFIG.site.serverUrl);
