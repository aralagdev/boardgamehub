import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import GameDetailView from "../views/GameDetailView.vue"; 
import AuthView from "../views/AuthView.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "home",
            component: HomeView
        },
        {
            path: "/detail",
            name: "detail",
            component: GameDetailView
        },
        {
            path: "/auth",
            name: "auth",
            component: AuthView
        }

    ]
})

export default router; 