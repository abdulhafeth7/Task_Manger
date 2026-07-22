<script setup lang="ts">
import {ref} from "vue"
import {useTaskStore} from "@/stores/task"
import {useAuthStore} from "@/stores/auth"
import TaskForm from "@/components/tasks/TaskForm.vue"
import TaskList from "@/components/tasks/TaskList.vue"

const taskStore = useTaskStore()
const auth = useAuthStore()
const editingTask = ref<any>(null)

const userTasks = ()=>{
    return taskStore.getUserTasks(auth.user!.id)
}

function saveTask(task:any){
    if(task.id){
        taskStore.updateTask(task)
    } else {
        taskStore.addTask({
            id:Date.now(),
            title:task.title,
            description:task.description,
            completed:false,
            userId:auth.user!.id
        })
    }
    editingTask.value=null
}

function removeTask(id:number){
    taskStore.deleteTask(id)
}

function toggleTask(id:number){
    taskStore.toggleComplete(id)
}
</script>

<template>
<div class="tasks-page">
    <div class="tasks-page-header">
        <h1>إدارة المهام</h1>
    </div>

    <div class="task-form-card">
        <h3>{{ editingTask ? 'تعديل المهمة' : 'إضافة مهمة جديدة' }}</h3>
        <TaskForm
            :task="editingTask"
            @save="saveTask"
            @cancel="editingTask = null"
        />
    </div>

    <div class="tasks-container">
        <TaskList
            :tasks="userTasks()"
            @delete="removeTask"
            @edit="editingTask=$event"
            @toggle="toggleTask"
        />
    </div>
</div>
</template>