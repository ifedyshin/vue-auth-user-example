import axios, { AxiosError } from 'axios';
import { ErrorHandler } from '@/shared/api/error-handler';

const http = axios.create({
  baseURL: '/mock-api'
});

http.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    return ErrorHandler.handle(error);
  }
);

export { http };
