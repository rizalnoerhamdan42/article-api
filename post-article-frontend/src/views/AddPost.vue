<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h3 class="mb-3">Add New Post</h3>
      <AlertBlock :message="error" />
      <form @submit.prevent>
        <div class="mb-3">
          <label class="form-label">Title</label>
          <input v-model="form.title" type="text" class="form-control" placeholder="Minimal 20 karakter"/>
        </div>
        <div class="mb-3">
          <label class="form-label">Content</label>
          <textarea v-model="form.content" class="form-control" rows="8" placeholder="Minimal 200 karakter"></textarea>
        </div>
        <div class="mb-3">
          <label class="form-label">Category</label>
          <input v-model="form.category" type="text" class="form-control" placeholder="Minimal 3 karakter"/>
        </div>
        <div class="d-flex gap-2">
          <button type="button" class="btn btn-success" @click="submit('published')">Publish</button>
          <button type="button" class="btn btn-secondary" @click="submit('draft')">Draft</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
  import api from '../services/api'
  import AlertBlock from '../components/AlertBlock.vue'

  export default {
    components: { AlertBlock },
    data() {
      return {
        form: { title:'', content:'', category:'', status:'' },
        error: ''
      }
    },
    methods: {
      async submit(status) {
        this.error = ''
        try {
          const payload = { ...this.form, status }
          await api.createPost(payload)
          this.$router.push('/')
        } catch (e) {
          if(e.response?.data?.errors){
            this.error = Object.values(e.response.data.errors).flat().join('\n')
          } else {
            this.error = e.response?.data?.message || e.message
          }
        }
      }
    }
  }
</script>
