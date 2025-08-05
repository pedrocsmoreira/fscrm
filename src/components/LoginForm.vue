<template>
    <div class="login-container">
        <div class="login-card">
            <div class="login-header">
                <h1>CRM Login</h1>
                <p>Sign in to your account</p>
            </div>
        
            <form @submit.prevent="handleLogin" class="login-form">
                <div class="form-group">
                    <label for="email">Email</label>
                    <input 
                        id="email"
                        v-model="email" 
                        type="email" 
                        required 
                        placeholder="Enter your email"
                        class="form-input"
                    />
                </div>
                
                <div class="form-group">
                    <label for="password">Password</label>
                    <input 
                        id="password"
                        v-model="password" 
                        type="password" 
                        required 
                        placeholder="Enter your password"
                        class="form-input"
                    />
                </div>
                
                <div class="form-group">
                    <label class="checkbox-label">
                        <input type="checkbox" v-model="rememberMe" />
                        <span class="checkmark"></span>
                        Remember me
                    </label>
                </div>
                
                <button type="submit" class="login-button" :disabled="isLoading">
                    <span v-if="isLoading">Signing in...</span>
                    <span v-else>Sign In</span>
                </button>
                
                <div v-if="errorMessage" class="error-message">
                    {{ errorMessage }}
                </div>
            </form>
        
            <div class="login-footer">
                <a href="#" class="forgot-password">Forgot your password?</a>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  login: [credentials: { email: string; password: string; rememberMe: boolean }]
}>()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
    isLoading.value = true
    errorMessage.value = ''
    
    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // For demo purposes, accept any email/password combination
        // In a real app, you would validate against your backend
        if (email.value && password.value) {
            emit('login', {
                email: email.value,
                password: password.value,
                rememberMe: rememberMe.value
            })
        } else {
            errorMessage.value = 'Please enter both email and password'
        }
    } catch (error) {
        errorMessage.value = 'Login failed. Please try again.'
    } finally {
        isLoading.value = false
    }
}
</script>

<style scoped>
    .login-container {
        width: 100vw;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .login-card {
        background: white;
        padding: 3rem;
        border-radius: 12px;
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        width: 100%;
        max-width: 400px;
        margin: 0 1rem;
    }

    .login-header {
        text-align: center;
        margin-bottom: 2rem;
    }

    .login-header h1 {
        font-size: 2rem;
        font-weight: 700;
        color: #1f2937;
        margin-bottom: 0.5rem;
    }

    .login-header p {
        color: #6b7280;
        font-size: 1rem;
    }

    .login-form {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }

    .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .form-group label {
        font-weight: 500;
        color: #374151;
        font-size: 0.875rem;
    }

    .form-input {
        padding: 0.75rem;
        border: 1px solid #d1d5db;
        border-radius: 6px;
        font-size: 1rem;
        transition: border-color 0.2s, box-shadow 0.2s;
    }

    .form-input:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .checkbox-label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: #374151;
        cursor: pointer;
        flex-direction: row !important;
    }

    .checkbox-label input[type="checkbox"] {
        margin: 0;
    }

    .login-button {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        padding: 0.75rem;
        border-radius: 6px;
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        transition: opacity 0.2s;
    }

    .login-button:hover:not(:disabled) {
        opacity: 0.9;
    }

    .login-button:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    .error-message {
        color: #dc2626;
        font-size: 0.875rem;
        text-align: center;
        padding: 0.5rem;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 6px;
    }

    .login-footer {
        text-align: center;
        margin-top: 1.5rem;
    }

    .forgot-password {
        color: #667eea;
        text-decoration: none;
        font-size: 0.875rem;
    }

    .forgot-password:hover {
        text-decoration: underline;
    }
</style>
