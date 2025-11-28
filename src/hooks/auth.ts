import axiosInstance from "../config/axios.config";

const useAuth = () => {    

    const registerService = async ({ name, email, password }: { name: string, email: string, password: string }) => {
        try {
            const response = await axiosInstance.post('/auth/register', {
                name,
                email,
                password
            })
            return response.data
        } catch (error) {
            throw error
        }
    }
    
    const loginService = async (email: string, password: string) => {
        try {
            const response = await axiosInstance.post('/auth/login', {
                email,
                password
            })
            
            // Guardar el token
            if (response.data.token) {
                localStorage.setItem('token', response.data.token)
            }
            
            return response.data
        } catch (error) {
            // El error ya fue manejado por el interceptor
            throw error
        }
    }

    const getUserProfile = async () => {
        try {
            // El token se agrega automáticamente por el interceptor
            const response = await axiosInstance.get('/user/profile')
            return response.data
        } catch (error) {
            throw error
        }
    }
    
    return {
        registerService,
        loginService,
        getUserProfile
    }
    
}

export default useAuth
