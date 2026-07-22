import { defineStore } from "pinia"
import { ref } from "vue"

import {
    saveData,
    getData,
    removeData
} from "../utils/storage"



interface User {

    id: number

    username: string

    password: string

}



export const useAuthStore = defineStore(
    "auth",

    () => {


        const user = ref<User | null>(
            getData<User>("currentUser")
        )



        function register(
            username: string,
            password: string
        ) {


            const users =
                getData<User[]>("users") || []



            const exists =
                users.find(
                    item => item.username === username
                )



            if (exists) {

                throw new Error(
                    "اسم المستخدم موجود مسبقاً"
                )

            }



            const newUser: User = {

                id: Date.now(),

                username,

                password

            }



            users.push(newUser)



            saveData(
                "users",
                users
            )

        }






        function login(
            username: string,
            password: string
        ) {


            const users =
                getData<User[]>("users") || []



            const currentUser =
                users.find(
                    item =>
                        item.username === username &&
                        item.password === password
                )



            if (!currentUser) {

                throw new Error(
                    "اسم المستخدم أو كلمة المرور غير صحيحة"
                )

            }



            user.value = currentUser



            saveData(
                "currentUser",
                currentUser
            )

        }






        function logout() {


            user.value = null


            removeData(
                "currentUser"
            )


        }






        function loadUser() {


            user.value =
                getData<User>("currentUser")


        }






        return {

            user,

            register,

            login,

            logout,

            loadUser

        }


    }

)