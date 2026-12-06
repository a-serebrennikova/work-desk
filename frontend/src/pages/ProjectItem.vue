<template>
  <div>
    <el-card
      v-for="task in tasks"
      :key="task.id"
      style="max-width: 480px; margin-bottom: 12px"
    >
      <h2>{{ task.title }}</h2>
      <p>{{ task.description }}</p>
      <el-tag :type="taskStatusesMap[task.status]">
        {{ taskStatusesMap[task.status] }}
      </el-tag>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { api } from "@/api";
import type { ITask } from "../../generated";

const taskStatusesMap: Record<ITask["status"], string> = {
  todo: "info",
  in_progress: "primary",
  done: "success",
};

const route = useRoute();
const tasks = ref<ITask[]>([]);

const fetchProjectTasks = async () => {
  try {
    tasks.value = await api.TasksService.getTasksByProject(
      Number(route.params.id),
    );
  } catch (error) {
    console.error("Error fetching project details:", error);
  }
};

onMounted(async () => {
  await fetchProjectTasks();
});
</script>

<style scoped></style>
