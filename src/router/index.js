import {createRouter, createWebHistory} from 'vue-router';
import Frontpage from "@/views/Frontpage.vue";
import Counter from "@/views/Counter.vue";
import Emoji from "@/views/Emoji.vue";
import DiceGame from "@/views/DiceGame.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
      {
          path: "/",
          name: "frontpage",
          component: Frontpage,
      },
      {
          path: "/counter",
          name: "counter",
          component: Counter,
      },
      {
          path: "/emoji",
          name: "emoji",
          component: Emoji,
      },
      {
          path: "/dicegame",
          name: "dicegame",
          component: DiceGame,
      },
  ]
})

export default router;