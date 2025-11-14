// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import RecipesList from '../components/Recipes/RecipesList.vue'
import RecipeDetail from '../components/Recipes/RecipeDetail.vue'
import CreateRecipe from '@/components/Recipes/CreateRecipe.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: RecipesList
  },
  {
    path: '/recipe/:name',
    name: 'RecipeDetail',
    component: RecipeDetail,
    props: true // permet de passer le paramètre "name" en prop
  },
  {
    path: '/recipe/create',
    name: 'CreateRecipe',
    component: CreateRecipe
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router