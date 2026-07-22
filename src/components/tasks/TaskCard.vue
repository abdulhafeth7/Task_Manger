<script setup lang="ts">
defineProps<{
    task: any
}>()

const emit = defineEmits([
    "delete",
    "edit",
    "toggle"
])
</script>

<template>
<div 
    class="task-card"
    :class="{ completed: task.completed }"
>
    <div class="task-info">
        <div class="task-title">{{ task.title }}</div>
        <div class="task-desc" v-if="task.description">{{ task.description }}</div>
        <div class="task-status">
            {{ task.completed ? "مكتملة" : "قيد التنفيذ" }}
        </div>
    </div>

    <div class="task-actions">
        <!-- Toggle button -->
        <button 
            class="btn-icon"
            :class="task.completed ? '' : 'success'"
            @click="emit('toggle', task.id)"
            :title="task.completed ? 'إلغاء الإكمال' : 'إكمال المهمة'"
        >
            <svg v-if="!task.completed" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </button>

        <!-- Edit button -->
        <button 
            class="btn-icon"
            @click="emit('edit', task)"
            title="تعديل"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
        </button>

        <!-- Delete button -->
        <button 
            class="btn-icon danger"
            @click="emit('delete', task.id)"
            title="حذف"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
        </button>
    </div>
</div>
</template>