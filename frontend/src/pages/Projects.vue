<template>
  <div v-loading.fullscreen.lock="isLoading">
    <create-edit-project-form @create="createProject" />
    <projects-list :projects="projects" v-if="!isLoading" />
  </div>
</template>

<script lang="ts">
import ProjectsList from "@/components/ProjectsList.vue";
import CreateEditProjectForm from "@/components/CreateEditProjectForm.vue";
import { api } from "@/api";
import type { IProjectInput, TProject } from "../../generated";

export default {
  components: {
    ProjectsList,
    CreateEditProjectForm,
  },
  data() {
    return {
      projects: [] as TProject[],
      isLoading: true,
    };
  },
  methods: {
    async createProject(newProject: Pick<IProjectInput, "name">) {
      try {
        const project = await api.ProjectsService.createProject({
          ...newProject,
          // TODO remove hardcoded owner_id and get it from the logged-in user
          owner_id: 1,
        });
        this.projects.push(project);
      } catch (error) {
        console.error("Error creating project:", error);
      }
    },
    async getAllProjects() {
      try {
        this.projects = await api.ProjectsService.getAllProjects();
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        this.isLoading = false;
      }
    },
  },
  mounted() {
    this.getAllProjects();
  },
};
</script>
