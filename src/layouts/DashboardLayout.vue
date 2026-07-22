<script setup lang="ts">
import { useAuthStore } from "@/stores/auth"
import { useRouter } from "vue-router"

const auth = useAuthStore()
const router = useRouter()

function logout(){
    auth.logout()
    router.push("/login")
}
</script>

<template>
<div class="dashboard-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
        <div class="brand">
            <h2>Task Manager</h2>
            <span>لوحة التحكم</span>
        </div>

        <nav class="menu">
            <router-link to="/dashboard" class="menu-item">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                الرئيسية
            </router-link>

            <router-link to="/tasks" class="menu-item">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                المهام
            </router-link>
        </nav>

        <button class="logout-btn" @click="logout">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            تسجيل خروج
        </button>
    </aside>

    <!-- Main Area -->
    <section class="content-area">
        <header class="topbar">
            <div class="user-greeting">
                مرحباً،
                <strong>{{ auth.user?.username }}</strong>
                👋
            </div>
            
            <div class="user-avatar">
                {{ auth.user?.username?.charAt(0).toUpperCase() }}
            </div>
        </header>

        <main class="page-content">
            <router-view v-slot="{ Component }">
                <transition name="list" mode="out-in">
                    <component :is="Component" />
                </transition>
            </router-view>
        </main>
    </section>
</div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>