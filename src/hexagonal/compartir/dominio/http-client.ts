import type { AxiosResponse, AxiosRequestConfig } from 'axios';

/**
 * Interface defining methods for making HTTP requests.
 * This interface provides an abstraction over basic HTTP operations,
 * allowing for easy integration and potential replacement of the underlying library.
 */
export interface HttpClient {
  /**
   * Performs an HTTP GET request.
   *
   * @template T - The expected data type of the response.
   * @param {string} url - The URL to which the request will be made.
   * @param {AxiosRequestConfig} [config] - Optional configuration for the request.
   * @returns {Promise<T>} A promise that resolves with the response data.
   * @throws {Error} If the request fails or the response cannot be processed.
   */
  get<T>(url: string, config?: AxiosRequestConfig): Promise<T>;

  /**
   * Performs an HTTP POST request.
   *
   * @template T - The expected data type of the response.
   * @param {string} url - The URL to which the request will be made.
   * @param {any} [data] - The data to send in the request body.
   * @param {AxiosRequestConfig} [config] - Optional configuration for the request.
   * @returns {Promise<T>} A promise that resolves with the response data.
   * @throws {Error} If the request fails or the response cannot be processed.
   */
  post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;

  /**
   * Performs an HTTP PUT request.
   *
   * @template T - The expected data type of the response.
   * @param {string} url - The URL to which the request will be made.
   * @param {any} [data] - The data to send in the request body.
   * @param {AxiosRequestConfig} [config] - Optional configuration for the request.
   * @returns {Promise<T>} A promise that resolves with the response data.
   * @throws {Error} If the request fails or the response cannot be processed.
   */
  put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;

  /**
   * Performs an HTTP Patch request.
   *
   * @template T - The expected data type of the response.
   * @param {string} url - The URL to which the request will be made.
   * @param {any} [data] - The data to send in the request body.
   * @param {AxiosRequestConfig} [config] - Optional configuration for the request.
   * @returns {Promise<T>} A promise that resolves with the response data.
   * @throws {Error} If the request fails or the response cannot be processed.
   */
  patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
  
  /**
   * Performs an HTTP DELETE request.
   *
   * @template T - The expected data type of the response.
   * @param {string} url - The URL to which the request will be made.
   * @param {AxiosRequestConfig} [config] - Optional configuration for the request.
   * @returns {Promise<T>} A promise that resolves with the response data.
   * @throws {Error} If the request fails or the response cannot be processed.
   */
  delete<T>(url: string, config?: AxiosRequestConfig): Promise<T>;

  /**
   * Performs an HTTP HEAD request.
   *
   * @template T - The expected data type of the response.
   * @param {string} url - The URL to which the request will be made.
   * @param {AxiosRequestConfig} [config] - Optional configuration for the request.
   * @returns {Promise<T>} A promise that resolves with the response data.
   * @throws {Error} If the request fails or the response cannot be processed.
   */
  head<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T, any>>;
}
