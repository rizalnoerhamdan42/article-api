<template>
  <div>
    <table class="table table-hover align-middle">
      <thead class="table-light">
        <tr>
          <th>Title</th>
          <th>Category</th>
          <th class="text-center" style="width:180px">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="post in posts" :key="post.id">
          <td>{{ post.title }}</td>
          <td>{{ post.category }}</td>
          <td class="text-center">
            <!-- Edit button -->
            <button
              v-if="!post.deleted_at"
              class="btn btn-sm btn-primary me-2 d-flex align-items-center"
              @click="$emit('edit', post)"
              title="Edit Post"
            >
              <i class="bi bi-pencil-fill me-1"></i> Edit
            </button>

            <!-- Trash button -->
            <button
              v-if="!post.deleted_at"
              class="btn btn-sm btn-danger me-2 d-flex align-items-center"
              @click="$emit('trash', post)"
              title="Trash Post"
            >
              <i class="bi bi-trash-fill me-1"></i> Trash
            </button>

            <!-- Restore button -->
            <button
              v-if="post.deleted_at"
              class="btn btn-sm btn-success d-flex align-items-center"
              @click="$emit('restore', post)"
              title="Restore Post"
            >
              <i class="bi bi-arrow-counterclockwise me-1"></i> Restore
            </button>
          </td>
        </tr>

        <tr v-if="posts.length === 0">
          <td colspan="3" class="text-center text-muted">Tidak ada data</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  posts: { type: Array, default: () => [] }
})
</script>

<style scoped>
.btn i {
  font-size: 1rem; /* icon lebih besar */
}
.btn {
  min-width: 70px; /* tombol lebih mudah diklik */
}
</style>
