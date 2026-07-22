import {
    createRouter,
    createWebHistory
} from "vue-router"


import Login from "@/views/auth/Login.vue"
import Register from "@/views/auth/Register.vue"

import DashboardLayout from "@/layouts/DashboardLayout.vue"

import Dashboard from "@/views/Dashboard.vue"
import Tasks from "@/views/Tasks.vue"

import { useAuthStore } from "@/stores/auth"



const router = createRouter({

    history:createWebHistory(),

    routes:[

        {
            path:"/login",
            component:Login,
            meta:{
                guest:true
            }
        },


        {
            path:"/register",
            component:Register,
            meta:{
                guest:true
            }
        },


        {
            path:"/",
            component:DashboardLayout,

            meta:{
                requiresAuth:true
            },

            children:[

                {
                    path:"dashboard",
                    component:Dashboard
                },


                {
                    path:"tasks",
                    component:Tasks
                }

            ]
        }


    ]

})





router.beforeEach((to)=>{


const auth =
useAuthStore()



if(
to.meta.requiresAuth &&
!auth.user
){

return "/login"

}



if(
to.meta.guest &&
auth.user
){

return "/dashboard"

}


})





export default router