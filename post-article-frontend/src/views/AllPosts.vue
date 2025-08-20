<template>
  <div>
    <h3 class="mb-3">All Posts</h3>

    <!-- Bootstrap tabs -->
    <ul class="nav nav-tabs mb-3">
      <li class="nav-item">
        <a
          class="nav-link"
          :class="{ active: tab === 'published' }"
          href="#"
          @click.prevent="changeTab('published')"
        >Published</a>
      </li>
      <li class="nav-item">
        <a
          class="nav-link"
          :class="{ active: tab === 'drafts' }"
          href="#"
          @click.prevent="changeTab('drafts')"
        >Drafts</a>
      </li>
      <li class="nav-item">
        <a
          class="nav-link"
          :class="{ active: tab === 'trashed' }"
          href="#"
          @click.prevent="changeTab('trashed')"
        >Trashed</a>
      </li>
    </ul>

    <!-- Post table -->
    <PostTable
      :posts="posts"
      @edit="editPost"
      @trash="trashPost"
      @restore="restorePost"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import PostTable from '../components/PostTable.vue'


const tab = ref('published')
const posts = ref([])

// Load posts dari API sesuai tab
async function loadPosts() {
  try {
    const res = await api.getPosts(tab.value)
    posts.value = res.data.data || []
    console.log(`Loaded posts for ${tab.value}:`, posts.value)
  } catch (e) {
    console.error('Error loading posts:', e)
    posts.value = []
  }
}

// Ganti tab
function changeTab(newTab) {
  tab.value = newTab
  loadPosts()
}

// Tombol edit
function editPost(post) {
  window.location.href = `/edit/${post.id}`
}

// Tombol trash (soft delete)
async function trashPost(post) {
  try {
    await api.trashPost(post.id)
    loadPosts()
  } catch (e) {
    console.error(e)
  }
}

// Tombol restore
async function restorePost(post) {
  try {
    await api.restorePost(post.id)
    loadPosts()
  } catch (e) {
    console.error(e)
  }
}

onMounted(loadPosts)
</script>
