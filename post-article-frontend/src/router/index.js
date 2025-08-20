import { createRouter, createWebHistory } from 'vue-router'
import AllPosts from '../views/AllPosts.vue'
import AddNew from '../views/AddNew.vue'
import EditPost from '../views/EditPost.vue'
import Preview from '../views/Preview.vue'

const routes = [
    { path: '/', component: AllPosts },
    { path: '/add', component: AddNew },
    { path: '/edit/:id', component: EditPost, props: true },
    { path: '/preview', component: Preview }
]

export default createRouter({
    history: createWebHistory(),
    routes
})
