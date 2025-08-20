<template>
  <div>
    <h3>Edit Post</h3>
    <form v-if="loaded" @submit.prevent="update('publish')">
      <div class="mb-3">
        <label class="form-label">Title</label>
        <input v-model="form.title" class="form-control" />
      </div>
      <div class="mb-3">
        <label class="form-label">Content</label>
        <textarea v-model="form.content" rows="6" class="form-control"></textarea>
      </div>
      <div class="mb-3">
        <label class="form-label">Category</label>
        <input v-model="form.category" class="form-control" />
      </div>

      <div class="d-flex gap-2">
        <button type="button" class="btn btn-outline-secondary" @click="update('draft')">Draft</button>
        <button type="button" class="btn btn-primary" @click="update('publish')">Publish</button>
      </div>
    </form>

    <div v-else>Loading...</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const form = ref({ title: '', content: '', category: '' })
const loaded = ref(false)

async function load() {
  try {
    const res = await api.getPost(route.params.id)
    const data = res.data.data || res.data
    form.value.title = data.title
    form.value.content = data.content
    form.value.category = data.category
    loaded.value = true
  } catch (e) {
    console.error(e)
    alert('Gagal memuat data')
    router.push('/')
  }
}

async function update(mode) {
  const payload = { ...form.value, status: mode === 'publish' ? 'published' : 'draft' }
  try {
    await api.updatePost(route.params.id, payload)
    alert('Berhasil diupdate')
    router.push('/')
  } catch (e) {
    console.error(e)
    alert('Gagal update')
  }
}

onMounted(load)
</script>
