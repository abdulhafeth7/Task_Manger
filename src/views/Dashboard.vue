<script setup lang="ts">
import { computed } from "vue"
import { useAuthStore } from "@/stores/auth"
import { useTaskStore } from "@/stores/task"

const auth = useAuthStore()
const taskStore = useTaskStore()

const userTasks = computed(()=>{
    if(!auth.user){
        return []
    }
    return taskStore.getUserTasks(auth.user.id)
})

const totalTasks = computed(()=>{
    return userTasks.value.length
})

const completedTasks = computed(()=>{
    return userTasks.value.filter(task=>task.completed).length
})

const pendingTasks = computed(()=>{
    return totalTasks.value - completedTasks.value
})
</script>

<template>
<div class="dashboard-page">

    <section class="welcome-card">
        <h1>مرحباً، {{ auth.user?.username }} 👋</h1>
        <p>أهلاً بك في لوحة إدارة المهام الخاصة بك. نتمنى لك يوماً مليئاً بالإنجازات!</p>
    </section>

    <section class="stats-grid">
        <div class="stat-card">
            <div class="stat-header">
                <h3>كل المهام</h3>
                <div class="stat-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
            </div>
            <strong>{{ totalTasks }}</strong>
        </div>

        <div class="stat-card">
            <div class="stat-header">
                <h3>المكتملة</h3>
                <div class="stat-icon success">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
            </div>
            <strong>{{ completedTasks }}</strong>
        </div>

        <div class="stat-card">
            <div class="stat-header">
                <h3>المتبقية</h3>
                <div class="stat-icon warning">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
            </div>
            <strong>{{ pendingTasks }}</strong>
        </div>
    </section>

</div>
</template>