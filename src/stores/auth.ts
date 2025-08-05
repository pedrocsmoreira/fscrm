import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

interface User {
    id: string
    email: string
    name: string
}

interface LoginCredentials {
    email: string
    password: string
    rememberMe: boolean
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isLoading = ref(false)

  const isAuthenticated = computed(() => !!user.value && !!token.value)

  const login = async (credentials: LoginCredentials) => {
    isLoading.value = true
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            // For demo purposes, create a mock user
            // In a real app, you would call your authentication API
            const mockUser: User = {
                id: '1',
                email: credentials.email,
                name: credentials.email.split('@')[0]
            }

            const mockToken = 'mock-jwt-token-' + Date.now()

            user.value = mockUser
            token.value = mockToken
            
            // Store in localStorage if remember me is checked
            if (credentials.rememberMe) {
                localStorage.setItem('auth-token', mockToken)
                localStorage.setItem('auth-user', JSON.stringify(mockUser))
            }
            
            return { success: true }
        } catch (error) {
            return { success: false, error: 'Login failed' }
        } finally {
            isLoading.value = false
        }
    }

    const logout = () => {
        user.value = null
        token.value = null
        localStorage.removeItem('auth-token')
        localStorage.removeItem('auth-user')
    }

    const checkAuth = () => {
        const savedToken = localStorage.getItem('auth-token')
        const savedUser = localStorage.getItem('auth-user')
        
        if (savedToken && savedUser) {
            try {
                token.value = savedToken
                user.value = JSON.parse(savedUser)
            } catch (error) {
                // Clear invalid data
                logout()
            }
        }
    }

    return {
        user,
        token,
        isLoading,
        isAuthenticated,
        login,
        logout,
        checkAuth
    }
})
