<script setup lang="ts">
import { ref } from "vue"
import { useAuthStore } from "@/stores/auth"
import { useRouter } from "vue-router"

const auth = useAuthStore()
const router = useRouter()

const username = ref("")
const password = ref("")

function handleRegister(){
    try {
        auth.register(username.value, password.value)
        router.push("/dashboard")
    } catch (e:any) {
    }
}
</script>

<template>
<div class="auth-container">
    <div class="auth-card">
        <div class="auth-header">
            <h1>إنشاء حساب</h1>
            <p>انضم إلينا وابدأ في إدارة مهامك بكفاءة</p>
        </div>

        <form @submit.prevent="handleRegister" class="auth-form">
            <div class="input-group">
                <label>اسم المستخدم</label>
                <input 
                    type="text" 
                    v-model="username" 
                    required 
                    placeholder="اختر اسم مستخدم"
                />
            </div>

            <div class="input-group">
                <label>كلمة المرور</label>
                <input 
                    type="password" 
                    v-model="password" 
                    required 
                    placeholder="اختر كلمة مرور قوية"
                />
            </div>

            <button type="submit" class="primary-btn">
                إنشاء الحساب
            </button>

            <div v-if="auth.error" class="error">
                {{ auth.error }}
            </div>
        </form>

        <div class="auth-footer">
            لديك حساب بالفعل؟
            <router-link to="/login">تسجيل الدخول</router-link>
        </div>
    </div>
</div>
</template>