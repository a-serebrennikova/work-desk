<template>
  <ul>
    <project-item
      v-for="project in projects"
      :key="project.id"
      :project="project"
    />
  </ul>
</template>

<script lang="ts">
import type { PropType } from "vue";
import ProjectItem from "./ProjectItem.vue";
import type { TProject } from "../../generated";

export default {
  components: {
    ProjectItem,
  },
  emits: ["delete"],
  props: {
    projects: {
      type: Array as PropType<TProject[]>,
      required: true,
    },
  },
};
</script>

<style scoped></style>
