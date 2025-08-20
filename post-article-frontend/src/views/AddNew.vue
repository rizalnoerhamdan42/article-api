<template>
<div>
<h3>Add New</h3>
<form @submit.prevent="save('publish')">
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
<button type="button" class="btn btn-outline-secondary" @click="save('draft')">Draft</button>
<button type="button" class="btn btn-primary" @click="save('publish')">Publish</button>
</div>
</form>
</div>
</template>


<script setup>
import { ref } from 'vue'
import api from '../services/api'
import { useRouter } from 'vue-router'


const router = useRouter()
const form = ref({ title: '', content: '', category: '' })


async function save(mode) {
const payload = { ...form.value, status: mode === 'publish' ? 'published' : 'draft' }
try {
await api.createPost(payload)
alert('Berhasil disimpan')
router.push('/')
} catch (e) {
console.error(e)
alert('Gagal menyimpan')
}
}
</script>