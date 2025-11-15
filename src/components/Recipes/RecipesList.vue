<template>
  <div class="item-list">
    <div class="d-flex justify-content-around p-2 mt-3 mb-3">
      <button type="button" class="btn secondary-button">A</button>
      <h1>Recettes</h1>
      <AddButton @clicked="goToCreateRecipe"></AddButton>
    </div>

    <ul>
      <li v-for="(item, index) in recipes" :key="index">
        <router-link :to="`/recipe/${encodeURIComponent(item._id)}`">
          {{ item.name }}
        </router-link>
        <button class="delete" @click="removeRecipe(item)">✕</button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { Recipe } from '@/interfaces/recipe.interface'
import { apiGetAllRecipes, apiRemoveRecipe } from '@/services/recipeService'
import AddButton from '@/shared/AddButton.vue'

const router = useRouter()
const recipes = ref<Recipe[]>([])
const API_URL = 'http://localhost:5050/api/recipes'

onMounted(async () => {
  getAllRecipes();
})

async function getAllRecipes(): Promise<void> {
  apiGetAllRecipes().then(allRecipes => recipes.value = allRecipes.data)
}

function goToCreateRecipe(): void {
  router.push('/recipe/create')
}

async function removeRecipe(item) {
  const recipeRemoved = await apiRemoveRecipe(item);
  if (recipeRemoved.status === 200) {
    await getAllRecipes();
  }
}
</script>


<style scoped>
.item-list {
  max-width: 400px;
  margin: 0 auto;
  padding: 10px;
  position: relative;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  background: #d5cfca;
  border-radius: 4px;
  padding: 8px;
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.delete {
  background-color: var(--primary-bg-color);
  border: none;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
}
</style>