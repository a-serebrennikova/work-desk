<template>
  <el-form label-position="top" @submit.prevent="createProject" class="form">
    <el-form-item label="Project Name">
      <el-input v-model="project.name" placeholder="Project Name" clearable />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" native-type="submit">Add Project</el-button>
    </el-form-item>
  </el-form>
</template>

<script lang="ts">
export default {
  data() {
    return {
      project: {
        name: "",
      },
    };
  },
  methods: {
    createProject() {
      if (this.project.name) {
        this.$emit("create", { ...this.project });
        this.project = {
          name: "",
        };
      }
    },
  },
};
</script>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  .el-input {
    --el-input-width: 220px;
  }
}
</style>
