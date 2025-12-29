import { createRouter, createWebHistory } from "vue-router"
import LoansView from "@/views/LoansView.vue"
import Accueil from "../page/MenuBarLayout.vue"
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "loans",
      component: LoansView,
    },
  ],
})

export default router
