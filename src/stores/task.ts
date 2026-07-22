import { defineStore } from "pinia"
import { ref } from "vue"

import {
    saveData,
    getData
} from "../utils/storage"



interface Task {

    id:number

    title:string

    description:string

    completed:boolean

    userId:number

}



export const useTaskStore = defineStore(
    "tasks",

    ()=>{


        const tasks = ref<Task[]>(

            getData<Task[]>("tasks") || []

        )




        function getUserTasks(
            userId:number
        ){

            return tasks.value.filter(
                task=>task.userId === userId
            )

        }





        function addTask(
            task:Task
        ){


            tasks.value.push(task)


            saveData(
                "tasks",
                tasks.value
            )


        }







        function deleteTask(
            id:number
        ){


            tasks.value =
            tasks.value.filter(
                task=>task.id !== id
            )



            saveData(
                "tasks",
                tasks.value
            )


        }







        function updateTask(
            updatedTask:Task
        ){


            const index =
            tasks.value.findIndex(
                task=>task.id === updatedTask.id
            )



            if(index !== -1){


                tasks.value[index] =
                updatedTask



                saveData(
                    "tasks",
                    tasks.value
                )

            }


        }







        function toggleComplete(
            id:number
        ){


            const task =
            tasks.value.find(
                task=>task.id === id
            )



            if(task){


                task.completed =
                !task.completed



                saveData(
                    "tasks",
                    tasks.value
                )


            }


        }







        return {


            tasks,

            getUserTasks,

            addTask,

            deleteTask,

            updateTask,

            toggleComplete


        }



    }

)