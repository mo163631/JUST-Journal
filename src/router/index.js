import { createRouter, createWebHistory } from "vue-router";
import Login from "../components/login.vue";
import Signup from "../components/signup.vue";
import ForgotPassword from "../components/forgot-pass.vue";
import home from "@/views/home.vue";
import about from "@/views/about.vue";
import policies from "@/views/policies.vue";
import authorDashboard from "@/views/authorDashboard.vue";
import reviewerDashboard from "@/views/reviewerDashboard.vue";
import editorDshboard from "@/views/editorDshboard.vue";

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
    path: "/authorDashboard",
    name: "authorDashboard",
    component: authorDashboard,
  },
  {
    path: "/reviewerDashboard",
    name: "reviewerDashboard",
    component: reviewerDashboard,
  },
  {
    path: "/editorDshboard",
    name: "editorDshboard",
    component: editorDshboard,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
