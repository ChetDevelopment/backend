<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCategories, deleteCategory } from '../api/categoryApi'

const router = useRouter()
const categories = ref([])

onMounted(async () => {
  const res = await getCategories()
  categories.value = res.data
})

async function handleDelete(id) {
  if (!confirm('Delete this category?')) return
  await deleteCategory(id)
  categories.value = categories.value.filter((c) => c.id !== id)
}
</script>

<template>
  <div class="container">
    <h1>Categories</h1>
    <router-link to="/create" class="btn btn-primary">+ New Category</router-link>
    <table v-if="categories.length">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="cat in categories" :key="cat.id">
          <td>{{ cat.id }}</td>
          <td>{{ cat.name }}</td>
          <td>{{ cat.dec }}</td>
          <td>
            <router-link :to="`/${cat.id}/edit`">Edit</router-link>
            <button @click="handleDelete(cat.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else>No categories found.</p>
  </div>
</template>

<style scoped>
.container { max-width: 800px; margin: 2rem auto; font-family: sans-serif; }
h1 { margin-bottom: 0.5rem; }
table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
th, td { border: 1px solid #ddd; padding: 0.5rem; text-align: left; }
th { background: #f4f4f4; }
a, button { margin-right: 0.5rem; }
.btn-primary { display: inline-block; padding: 0.5rem 1rem; background: #42b883; color: #fff; text-decoration: none; border-radius: 4px; }
</style>
