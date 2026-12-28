import axios from 'axios'

export type ApiResponse<T> = {
  success: boolean
  message: string
  data: T | null
}

export const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

export async function post<T>(url: string, body: unknown): Promise<ApiResponse<T>> {
  try {
    const res = await api.post<ApiResponse<T>>(url, body)
    return res.data
  } catch (error) {

    if (axios.isAxiosError<ApiResponse<T>>(error) && error.response?.data?.message) {
      return error.response.data
    }
    return { success: false, message: 'No se pudo conectar con el servidor', data: null }
  }
}