<template>
  <div>
    <h3 class="mb-3">Preview Published Posts</h3>

    <div v-if="loading" class="text-center">
      Loading...
    </div>

    <div v-else>
      <div v-if="posts.length === 0" class="text-center">
        Tidak ada artikel yang dipublish.
      </div>

      <div v-for="post in paginatedPosts" :key="post.id" class="card mb-3 shadow-sm">
        <div class="card-body">
          <h5>{{ post.title }}</h5>
          <small class="text-muted">{{ post.category }}</small>
          <p class="mt-2">{{ post.content }}</p>
        </div>
      </div>

      <nav v-if="totalPages > 1">
        <ul class="pagination justify-content-center">
          <li class="page-item" :class="{disabled: currentPage===1}">
            <button class="page-link" @click="currentPage--">Previous</button>
          </li>
          <li class="page-item" v-for="page in totalPages" :key="page" :class="{active: page===currentPage}">
            <button class="page-link" @click="currentPage=page">{{ page }}</button>
          </li>
          <li class="page-item" :class="{disabled: currentPage===totalPages}">
            <button class="page-link" @click="currentPage++">Next</button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup>
    import { ref, onMounted, computed, watch } from 'vue'
    import api from '../services/api'

    const posts = ref([])
    const loading = ref(true)
    const currentPage = ref(1)
    const perPage = 5

    // Fetch published posts
    async function load() {
    loading.value = true
    try {
        const res = await api.getPosts('published')
        posts.value = res.data.data || []
    } catch (e) {
        console.error(e)
        posts.value = []
    } finally {
        loading.value = false
    }
    }

    // Computed untuk pagination
    const totalPages = computed(() => Math.ceil(posts.value.length / perPage))
    const paginatedPosts = computed(() => {
    const start = (currentPage.value - 1) * perPage
    return posts.value.slice(start, start + perPage)
    })

    // Reset halaman jika posts berubah
    watch(posts, () => { currentPage.value = 1 })

    onMounted(load)
</script>
