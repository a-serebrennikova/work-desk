import { createRouter, createWebHistory } from "vue-router";
import MainPage from "@/pages/Main.vue";
import ProjectsPage from "@/pages/Projects.vue";
import ProjectItem from "@/pages/ProjectItem.vue";

const routes = [
  {
    path: "/",
    component: MainPage,
  },
  {
    path: "/projects",
    component: ProjectsPage,
  },
  {
    path: "/projects/:id",
    component: ProjectItem,
  },
];

export const router = createRouter({
  routes,
  history: createWebHistory(),
});
