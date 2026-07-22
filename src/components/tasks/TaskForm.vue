<script setup lang="ts">
import { ref, watch } from "vue"

const props = defineProps<{
    task?: any
}>()

const emit = defineEmits(["save", "cancel"])

const title = ref("")
const description = ref("")

watch(() => props.task, (newTask) => {
    if (newTask) {
        title.value = newTask.title
        description.value = newTask.description || ""
    } else {
        title.value = ""
        description.value = ""
    }
}, { immediate: true })

function submit() {
    if (!title.value.trim()) return
    emit("save", {
        ...props.task,
        title: title.value,
        description: description.value
    })
    title.value = ""
    description.value = ""
}
</script>

<template>
<form @submit.prevent="submit" class="task-form-grid">
    <div>
        <input 
            type="text" 
            v-model="title" 
            placeholder="عنوان المهمة..." 
            required 
        />
    </div>
    
    <div>
        <input 
            type="text" 
            v-model="description" 
            placeholder="وصف إضافي (اختياري)..." 
        />
    </div>
    
    <div style="display: flex; gap: 8px;">
        <button type="submit" class="btn-primary" style="white-space: nowrap;">
            {{ task ? "تحديث المهمة" : "إضافة" }}
            <svg v-if="!task" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width: 20px; height: 20px;">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
        </button>
        <button v-if="task" type="button" class="btn-danger" @click="emit('cancel')" style="white-space: nowrap;">
            إلغاء
        </button>
    </div>
</form>
</template>