import axios, { AxiosError, AxiosRequestConfig, Method } from 'axios';
import { API_URL } from '@env';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

type ApiConfig = {
  url: string;
  method?: Method;
  data?: AxiosRequestConfig['data'];
  params?: AxiosRequestConfig['params'];
};



export const api = <T = any>(config: ApiConfig) =>
  axiosInstance<T>({
    url: config.url,
    method: config.method,
    data: config.data,
    params: config.params,
  });

export const axiosBaseQuery =
  () =>
    async ({ url, method = "GET", data, params }: ApiConfig) => {
      try {
        const response = await api({ url, method, data, params });
        return { data: response.data };
      } catch (error) {
        const err = error as AxiosError;
        return {
          error: {
            status: err.response?.status ?? 'FETCH_ERROR',
            data: err.response?.data ?? err.message,
          },
        };
      }
    };
