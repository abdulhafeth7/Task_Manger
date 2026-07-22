<script setup lang="ts">
import TaskCard from "./TaskCard.vue"

defineProps<{
    tasks: any[]
}>()

const emit = defineEmits(["delete", "edit", "toggle"])
</script>

<template>
<transition-group name="list" tag="div" style="display: flex; flex-direction: column; gap: 1.25rem;">
    <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @delete="emit('delete', $event)"
        @edit="emit('edit', $event)"
        @toggle="emit('toggle', $event)"
    />
    
    <div v-if="tasks.length === 0" class="empty-state" key="empty" style="text-align: center; padding: 3rem; color: var(--text-muted);">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 64px; height: 64px; margin: 0 auto 1rem; opacity: 0.5;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3>لا توجد مهام حالياً</h3>
        <p>ابدأ بإضافة بعض المهام لإدارتها من هنا.</p>
    </div>
</transition-group>
</template>