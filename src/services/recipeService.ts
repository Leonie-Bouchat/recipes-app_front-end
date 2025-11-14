import { Recipe } from '@/interfaces/recipe.interface';
import axios from 'axios'

const API_URL = 'http://localhost:5050/api/recipes'

export async function apiAddRecipe(recipeData: Recipe): Promise<any> {
  if (recipeData.name.trim() !== '') {
    try {
        const payload = {
            name: recipeData.name,
            comments: recipeData.comment ? [recipeData.comment] : []
        }
        return await axios.post(API_URL, payload);
    } catch (err) {
        console.error('Creation impossible: ', err);
    }
  } else {
    console.error('La recette doit avoir un nom');
  }
}

export async function apiGetAllRecipes() {
  return await axios.get(API_URL)
}

export async function apiGetRecipeById(recipeId) {
  return await axios.get(`http://localhost:5050/api/recipe/${recipeId}`)
}

export async function apiRemoveRecipe(item) {
  try {
    return await axios.delete(`${API_URL}/${item._id}`)
  } catch (err) {
    console.error('Erreur suppression :', err)
  }
}