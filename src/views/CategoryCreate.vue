<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createCategory } from '../api/categoryApi'

const router = useRouter()
const form = ref({ name: '', dec: '' })
const errors = ref({})

async function handleSubmit() {
  try {
    await createCategory(form.value)
    router.push({ name: 'categories.index' })
  } catch (e) {
    if (e.response?.status === 422) errors.value = e.response.data.errors
  }
}
</script>

<template>
  <div class="container">
    <h1>New Category</h1>
    <form @submit.prevent="handleSubmit">
      <div>
        <label>Name</label>
        <input v-model="form.name" />
        <span v-if="errors.name">{{ errors.name[0] }}</span>
      </div>
      <div>
        <label>Description</label>
        <textarea v-model="form.dec"></textarea>
        <span v-if="errors.dec">{{ errors.dec[0] }}</span>
      </div>
      <button type="submit">Save</button>
      <router-link to="/">Cancel</router-link>
    </form>
  </div>
</template>

<style scoped>
.container { max-width: 500px; margin: 2rem auto; font-family: sans-serif; }
h1 { margin-bottom: 1rem; }
form div { margin-bottom: 1rem; }
label { display: block; margin-bottom: 0.25rem; }
input, textarea { width: 100%; padding: 0.5rem; box-sizing: border-box; }
span { color: red; font-size: 0.85rem; }
button { margin-right: 0.5rem; }
</style>
