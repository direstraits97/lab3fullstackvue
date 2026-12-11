import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import InfoView from "@/views/InfoView.vue";
import GameView from "@/views/GameView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: HomeView,
    },
    {
      path: "/spel",
      component: GameView,
    },
    {
      path: "/information",
      component: InfoView,
    },
  ],
});

export default router;
