<template>
  <header></header>
  <main v-loading.fullscreen.lock="isPostLoading">
    <create-edit-project-form @create="createProject" />
    <projects-list :projects="projects" v-if="!isPostLoading" />
  </main>
</template>

<script lang="ts">
import ProjectsList from "@/components/ProjectsList.vue";
import CreateEditProjectForm from "@/components/CreateEditProjectForm.vue";
import axios from "axios";
import { ElLoading } from "element-plus";

const loading = ElLoading.service({
  lock: true,
  text: "Loading",
});

export default {
  components: {
    ProjectsList,
    CreateEditProjectForm,
  },
  data() {
    return {
      projects: [] as {
        id: number;
        name: string;
      }[],
      isPostLoading: false,
    };
  },
  methods: {
    async createProject(newProject: { name: string }) {
      try {
        const response = await axios.post("/projects", {
          ...newProject,
          // TODO remove hardcoded owner_id and get it from the logged-in user
          owner_id: 1,
        });
        this.projects.push(response.data);
      } catch (error) {
        console.error("Error creating project:", error);
      }
    },
    async getAllProjects() {
      try {
        const response = await axios.get("/projects");
        this.projects = response.data;
        this.isPostLoading = false;
        loading.close();
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    },
  },
  mounted() {
    this.getAllProjects();
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

ul {
  list-style: none;
  padding: 0;
}

main {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
}
</style>
