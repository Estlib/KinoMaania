import { createRouter, createWebHistory } from 'vue-router'
import RegisterView from "@/views/RegisterView.vue"
import LoginView from '@/views/LoginView.vue'
import MoviesView from '@/views/MoviesView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      //esimene router mida laetakse indexis, vaikeväärtusena
      path: "/",
      redirect: "/movies"
    },
    {
      path: "/register",
      name: "register",
      component: RegisterView
    },{
      path: "/login",
      name: "login",
      component: LoginView
    },{
      path: "/movies",
      name: "movies",
      component: MoviesView
    }
  ],
})

export default router
