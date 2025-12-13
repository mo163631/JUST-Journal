import { createRouter, createWebHistory } from "vue-router";
import Login from "../components/login.vue";
import Signup from "../components/signup.vue";
import ForgotPassword from "../components/forgot-pass.vue";
import home from "@/views/home.vue";
import about from "@/components/about.vue";
import policies from "@/components/policies.vue";
import author from "@/views/author.vue";
import reviewer from "@/views/reviewer.vue";
import editor from "@/views/editor.vue";

const routes = [
  { path: "/login", name: "Login", component: Login },
  { path: "/signup", name: "Signup", component: Signup },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: ForgotPassword,
  },
  {
    path: "/",
    name: "hmoe",
    component: home,
  },
  {
    path: "/about",
    name: "about",
    component: about,
  },
  {
    path: "/policies",
    name: "policies",
    component: policies,
  },
  {
    path: "/author",
    name: "author",
    component: author,
  },
  {
    path: "/reviewer",
    name: "reviewer",
    component: reviewer,
  },
  {
    path: "/editor",
    name: "editor",
    component: editor,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
