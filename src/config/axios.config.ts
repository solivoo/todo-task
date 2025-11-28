// src/config/axios.config.ts
import axios, { AxiosError } from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_URL_BASE,
    timeout: 10000, 
    headers: {
        'Content-Type': 'application/json',        
    },
})

// Interceptor de solicitud (REQUEST)
axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('token')
        
        // Solo agregar el token si existe
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        
        return config
    },
    (error: AxiosError) => {
        console.error('Error en la solicitud:', error)
        return Promise.reject(error)
    }
)


axiosInstance.interceptors.response.use(
    (response) => {        
        return response
    },
    (error: AxiosError) => {
        // Manejo de errores comunes
        if (error.response) {
            const status = error.response.status
            
            switch (status) {
                case 401:
                    // Token inválido o expirado
                    console.error('No autorizado - Token inválido o expirado')
                    localStorage.removeItem('token')
                    // Redirigir al login
                    window.location.href = '/login'
                    break
                    
                case 403:                    
                    console.error('Acceso prohibido - Sin permisos')
                    break
                    
                case 404:
                    console.error('Recurso no encontrado')                    
                    break
                    
                case 500:
                    console.error('Error interno del servidor')
                    break
                    
                default:
                    console.error(`Error ${status}:`, error.response.data)
            }
        } else if (error.request) {
            // La solicitud se hizo pero no hubo respuesta
            console.error('Error de red - Sin respuesta del servidor')
        } else {
            // Algo pasó al configurar la solicitud
            console.error('Error al configurar la solicitud:', error.message)
        }
        
        return Promise.reject(error)
    }
)

export default axiosInstance