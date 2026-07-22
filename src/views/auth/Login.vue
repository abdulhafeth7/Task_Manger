<script setup lang="ts">
import { ref } from "vue"
import { useAuthStore } from "@/stores/auth"
import { useRouter } from "vue-router"

const auth = useAuthStore()
const router = useRouter()

const username = ref("")
const password = ref("")

function handleLogin(){
    try {
        auth.login(username.value, password.value)
        router.push("/dashboard")
    } catch (e:any) {
        // Error is handled in the store usually
    }
}
</script>

<template>
<div class="auth-container">
    <div class="auth-card">
        <div class="auth-header">
            <h1>مرحباً بعودتك</h1>
            <p>قم بتسجيل الدخول للوصول إلى لوحة التحكم الخاصة بك</p>
        </div>

        <form @submit.prevent="handleLogin" class="auth-form">
            <div class="input-group">
                <label>اسم المستخدم</label>
                <input 
                    type="text" 
                    v-model="username" 
                    required 
                    placeholder="أدخل اسم المستخدم"
                />
            </div>

            <div class="input-group">
                <label>كلمة المرور</label>
                <input 
                    type="password" 
                    v-model="password" 
                    required 
                    placeholder="أدخل كلمة المرور"
                />
            </div>

            <button type="submit" class="primary-btn">
                تسجيل الدخول
            </button>

            <div v-if="auth.error" class="error">
                {{ auth.error }}
            </div>
        </form>

        <div class="auth-footer">
            ليس لديك حساب؟
            <router-link to="/register">إنشاء حساب جديد</router-link>
        </div>
    </div>
</div>
</template>