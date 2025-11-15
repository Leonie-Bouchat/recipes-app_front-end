<template>
      <div class="d-flex justify-content-around p-2 mt-3 mb-3">
      <router-link to="/" class="btn secondary-button">⬅</router-link>
      <h1>Nouvelle recette</h1>
      <AddButton @clicked="goToCreateRecipe"></AddButton>
    </div>

    <form @submit.prevent="addNewRecipe">
      <!-- Champ nom de la recette -->
      <div class="form-item">
        <label for="name">Nom : </label>
        <input id="name" v-model="recipeData.name" required />
      </div>

      <!-- Champ commentaire -->
      <div class="form-item">
        <label for="comment">Commentaire : </label>
        <input id="comment" v-model="recipeData.comment"></input>
      </div>

      <button type="submit" class="btn">Enregistrer</button>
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

form {
  background-color: var(--tertiary-bg-color);
  margin-left: 15px;
  margin-right: 15px;
  padding: 20px;
  border-radius: 20px;
  bottom: 0;
  height: 100%;
}

.form-item {
  text-align: left;
  margin: 5px;
}

label {
  margin-right: 5px;
}
</style>