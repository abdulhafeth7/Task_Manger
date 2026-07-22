import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'

import router from './router'

import './assets/styles/main.css'


import {useAuthStore} from "./stores/auth"



const app=createApp(App)



app.use(createPinia())


const auth =
useAuthStore()


auth.loadUser()



app.use(router)



app.mount('#app')