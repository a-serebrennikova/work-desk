<template>
  <li :key="project.id" class="project-item">
    <div class="project-item">
      <el-button
        :key="project.name"
        link
        @click="$router.push(`/projects/${project.id}`)"
      >
        <el-text class="mx-1" size="large">{{ project.name }}</el-text>
      </el-button>
    </div>

    <el-button
      type="danger"
      :icon="Delete"
      :loading="isDeleting"
      circle
      @click="deleteProject"
    />
  </li>
</template>

<script setup lang="ts">
import { Delete } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";
import { ref } from "vue";
import { api } from "@/api";
import type { TProject } from "../../generated";

const isDeleting = ref(false);
const props = defineProps<{
  project: TProject;
}>();

async function deleteProject() {
  if (isDeleting.value) return;

  isDeleting.value = true;
  try {
    await api.ProjectsService.deleteProject(props.project.id);
  } catch (error) {
    console.error("Error deleting project:", error);
    ElMessage.error("Error deleting project:");
  } finally {
    isDeleting.value = false;
  }
}
</script>

<style scoped>
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
}
.project-item {
  display: flex;
  gap: 10px;
}
</style>
