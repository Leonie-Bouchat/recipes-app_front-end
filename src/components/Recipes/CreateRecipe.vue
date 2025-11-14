<template>
    <router-link to="/">⬅</router-link>
    <h2>Créer une nouvelle recette</h2>

    <form @submit.prevent="addNewRecipe">
      <!-- Champ nom de la recette -->
      <div>
        <label for="name">Nom : </label>
        <input id="name" v-model="recipeData.name" required />
      </div>

      <!-- Champ commentaire -->
      <div>
        <label for="comment">Commentaire : </label>
        <textarea id="comment" v-model="recipeData.comment" placeholder="Votre commentaire"></textarea>
      </div>

      <button type="submit">Enregistrer</button>
    </form>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { apiAddRecipe } from '@/services/recipeService'

const recipeData = ref({
  name: '',
  comment: ''
})
const router = useRouter()
const newRecipe = ref(null)

async function addNewRecipe() {
    try {
        const recipeCreated = await apiAddRecipe(recipeData.value)
        if(recipeCreated.status === 201) {
            newRecipe.value = ''
            router.push('/')
        }
    } catch (err) {
    console.error('Erreur création recette :', err)
  }
}


</script>

<style scoped>
.input-section {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>