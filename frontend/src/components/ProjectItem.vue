<template>
  <li :key="project.id" class="project-item">
    <div class="project-item">
      <el-text class="mx-1" size="large">{{ project.name }}</el-text>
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
import axios from "axios";
import { ElMessage } from "element-plus";
import { ref } from "vue";

interface Project {
  id: number;
  name: string;
}

const isDeleting = ref(false);
const props = defineProps<{
  project: Project;
}>();

async function deleteProject() {
  if (isDeleting.value) return;

  isDeleting.value = true;
  try {
    await axios.delete(`/projects/${props.project.id}`);
  } catch (error) {
    console.error("Error deleting project:", error);
    ElMessage.error("Не удалось удалить проект. Попробуйте ещё раз.");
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
