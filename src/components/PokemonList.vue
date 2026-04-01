<template>
  <div>
    <h1>Lista de Pokemon</h1>
    <button @click="fetchpokemon" :disabled="isLoading">
      {{ isLoading ? 'Cargando' : 'Cargar Pokemon' }}
    </button>

    <p v-if="error" class="error">¡Error al cargar Pokémon!</p>

    <ul v-if="pokemons.length && !isLoading">
      <li v-for="pokemon in pokemons" :key="pokemon.name">
        {{ pokemon.name.toUpperCase() }}
        <button @click="showpokemonDetails(pokemon.url)">Ver detalles</button>
      </li>
    </ul>
    <p v-else-if="!isLoading && !pokemons.length">No hay Pokemon cargados</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import pokeApi from '../api/axios.js'

const pokemons = ref([])
const isLoading = ref(false)
const error = ref(null)

const fetchpokemon = async () => {
  isLoading.value = true

  error.value = null
  try {
    const response = await pokeApi.get('/pokemon?limit=10')
    pokemons.value = response.data.results
  } catch (err) {
    error.value = err.message
    console.error('Error', err)
  } finally {
    isLoading.value = false
  }
}

const showpokemonDetails = (url) => {
  console.log('Detalles del Pokemon:', url)
  // Aquí podrías navegar a una página de detalles o mostrar un modal con la información del Pokémon
}
</script>

<style scoped>
.error {
  color: red;
}

button {
  margin: 10px 0;
  padding: 8px 16px;
  cursor: pointer;
}
</style>
