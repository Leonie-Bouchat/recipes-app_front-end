<template>
  <div class="item-detail">
    <h2>{{ recipe?.name }}</h2>

    <router-link to="/">⬅</router-link>

  </div>
</template>

<script setup lang="ts">
import type { Recipe } from '@/interfaces/recipe.interface';
import { apiGetRecipeById } from '@/services/recipeService';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router'

const recipe = ref<Recipe | null>(null)
const router = useRouter()

onMounted(async () => {
  try {
    const id = router.currentRoute.value.params.name
    const res = await apiGetRecipeById(id)
    recipe.value = res.data
  } catch (err) {
    console.error('Error when getting by id:', err)
  }
})

</script>