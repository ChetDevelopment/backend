import { createRouter, createWebHistory } from 'vue-router'
import CategoryList from '../views/CategoryList.vue'
import CategoryCreate from '../views/CategoryCreate.vue'
import CategoryEdit from '../views/CategoryEdit.vue'

const routes = [
  { path: '/', name: 'categories.index', component: CategoryList },
  { path: '/create', name: 'categories.create', component: CategoryCreate },
  { path: '/:id/edit', name: 'categories.edit', component: CategoryEdit },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
